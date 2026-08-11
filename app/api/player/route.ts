import { NextResponse } from "next/server";
import { db } from "@/src/db";
import { players, gameStats } from "@/src/db/schema";
import { eq } from "drizzle-orm";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { playerHash } = body;

    // Validation des champs requis
    if (!playerHash) {
      return NextResponse.json({ error: "Données manquantes" }, { status: 400 });
    }

    // 1. Récupérer ou créer le joueur via son hash
    let player = await db.query.players.findFirst({
      where: eq(players.playerHash, playerHash),
    });

    if (!player) {
      const [newPlayer] = await db
        .insert(players)
        .values({ playerHash })
        .returning();
      player = newPlayer;
    }

    return NextResponse.json({ success: true, playerId: player.id });
  } catch (error) {
    console.error("Erreur d'insertion BDD:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}