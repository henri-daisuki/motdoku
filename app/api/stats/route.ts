import { NextResponse } from "next/server";
import { db } from "@/src/db";
import { players, gameStats } from "@/src/db/schema";
import { eq } from "drizzle-orm";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { playerHash, date, rankId, scorePoints, scorePercentage, isPerfect } = body;

    if (!playerHash) {
      return NextResponse.json({ error: "playerHash manquant" }, { status: 400 });
    }

    // 1. Tenter l'insertion atomique (Upsert)
    const [insertedPlayer] = await db
      .insert(players)
      .values({ playerHash })
      .onConflictDoNothing({ target: players.playerHash })
      .returning();

    // 2. Si le joueur existait déjà, on va le chercher
    const player = insertedPlayer ?? (await db.query.players.findFirst({
      where: eq(players.playerHash, playerHash),
    }));

    if (!player) {
      return NextResponse.json({ error: "Impossible de récupérer le joueur" }, { status: 500 });
    }

    // 3. Si les données de partie sont présentes, enregistrer les stats
    if (date && rankId !== undefined && scorePercentage !== undefined) {
      await db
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
            scorePercentage: Number(scorePercentage),
            isPerfect: Boolean(isPerfect),
          },
        });
    }

    return NextResponse.json({ success: true, playerId: player.id });
  } catch (error) {
    console.error("Erreur d'insertion/mise à jour BDD:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}