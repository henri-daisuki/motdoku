import { NextResponse } from "next/server";
import { db } from "@/src/db";
import { players, gameStats } from "@/src/db/schema";
import { eq, and, gt, lt, or, count } from "drizzle-orm";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { playerHash, date, rankId, scorePoints, scorePercentage, isPerfect } = body;

    if (!playerHash) {
      return NextResponse.json({ error: "playerHash manquant" }, { status: 400 });
    }

    // 1. Insertion / Récupération du joueur
    const [insertedPlayer] = await db
      .insert(players)
      .values({ playerHash })
      .onConflictDoNothing({ target: players.playerHash })
      .returning();

    const player = insertedPlayer ?? (await db.query.players.findFirst({
      where: eq(players.playerHash, playerHash),
    }));

    if (!player) {
      return NextResponse.json({ error: "Joueur introuvable" }, { status: 500 });
    }

    let currentGameStat;

    // 2. Enregistrement / MÀJ du score du jour et récupération de l'enregistrement
    if (date && rankId !== undefined && scorePercentage !== undefined) {
      const [upserted] = await db
        .insert(gameStats)
        .values({
          playerId: player.id,
          date,
          rankId: Number(rankId),
          scorePoints: Number(scorePoints),
          scorePercentage: Number(scorePercentage),
          isPerfect: Boolean(isPerfect),
        })
        .onConflictDoUpdate({
          target: [gameStats.playerId, gameStats.date],
          set: {
            rankId: Number(rankId),
            scorePoints: Number(scorePoints),
            scorePercentage: Number(scorePercentage),
            isPerfect: Boolean(isPerfect),
          },
        })
        .returning();

      currentGameStat = upserted;
    }

    if (!currentGameStat) {
      currentGameStat = await db.query.gameStats.findFirst({
        where: and(eq(gameStats.playerId, player.id), eq(gameStats.date, date)),
      });
    }

    if (!currentGameStat) {
      return NextResponse.json({ error: "Statistique introuvable" }, { status: 404 });
    }

    const betterPlayers = await db
      .select({ total: count() })
      .from(gameStats)
      .where(
        and(
          eq(gameStats.date, date),
          or(
            // Cas 1 : Score strictement supérieur
            gt(gameStats.scorePoints, Number(scorePoints)),
            // Cas 2 : Score égal, mais enregistré plus tôt
            and(
              eq(gameStats.scorePoints, Number(scorePoints)),
              lt(gameStats.createdAt, currentGameStat.createdAt)
            )
          )
        )
      );

    const leaderboardsRank = Number(betterPlayers[0]?.total || 0) + 1;

    return NextResponse.json({ success: true, rank: leaderboardsRank });
  } catch (error) {
    console.error("Erreur serveur:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}