import { NextResponse } from "next/server";
import { db } from "@/src/db";
import { gameStats } from "@/src/db/schema";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { date, rankId, scorePercentage, isPerfect } = body;

    if (!date || rankId === undefined || scorePercentage === undefined) {
      return NextResponse.json({ error: "Données manquantes" }, { status: 400 });
    }

    await db.insert(gameStats).values({
      date,
      rankId,
      scorePercentage,
      isPerfect: Boolean(isPerfect),
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Erreur d'insertion BDD:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}