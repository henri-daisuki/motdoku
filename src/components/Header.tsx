interface HeaderProps {
  onOpenModalHelp: () => void;
  onOpenModalSettings: () => void;
  onOpenModalStats: () => void;
}

export default function Header({
  onOpenModalHelp,
  onOpenModalSettings,
  onOpenModalStats,
}: HeaderProps) {
  return (
    <header className="w-full border-b border-slate-200/80 bg-white/50 backdrop-blur-xs sticky top-0 z-10">
      <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* Titre / Logo */}
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-extrabold tracking-wider text-slate-800 uppercase">
            Motdoku
          </h1>
          <span className="text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-500 border border-slate-200/60">
            BETA
          </span>
        </div>

        {/* Boutons d'action IHM */}
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            onClick={onOpenModalHelp}
            aria-label="Aide"
            className="flex gap-[.5rem] p-2 rounded-lg text-slate-600 hover:text-indigo-600 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {/* Icone Aide / Question */}
            <span className="hidden sm:block">Aide</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </button>

          <button
            onClick={onOpenModalStats}
            aria-label="Statistiques"
            className="flex gap-[.5rem] p-2 rounded-lg text-slate-600 hover:text-indigo-600 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {/* Icone Stats / Graphique */}
            <span  className="hidden sm:block">Statistiques</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}