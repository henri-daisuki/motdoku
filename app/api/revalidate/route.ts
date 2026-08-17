import { revalidatePath } from 'next/cache'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const secret = request.nextUrl.searchParams.get('secret')
  
  // Vérifie un token secret pour éviter que n'importe qui regénère ton site
  if (secret !== process.env.MY_SECRET_TOKEN) {
    return NextResponse.json({ message: 'Invalid token' }, { status: 401 })
  }

  // Invalide le cache de la page d'accueil (ou du chemin de ton jeu)
  revalidatePath('/')
  
  return NextResponse.json({ revalidated: true, now: Date.now() })
}