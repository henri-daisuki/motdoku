interface ModalContentStatsProps {
  score: number,
}

export default function ModalContentStats({score}: ModalContentStatsProps) {
  return (
    <div className="space-y-6 text-slate-900">
      {/* Badge central du Score */}
      <div className="flex flex-col items-center justify-center p-6 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
          Votre score du jour
        </span>
        
        {/* Affichage style Tuiles Scrabble */}
        <div className="flex items-center gap-1 my-2">
          {String(score).split("").map((digit, idx) => (
            <div
              key={idx}
              className="relative flex h-12 w-10 items-center justify-center rounded-xl bg-slate-900 border border-slate-700 font-black text-white text-2xl shadow-md"
            >
              {digit}
            </div>
          ))}
          <span className="text-sm font-bold text-indigo-600 ml-2">PTS</span>
        </div>
      </div>

      {/* Message & Actions */}
      <div className="space-y-4">
        <p className="text-center text-sm font-medium text-slate-600">
          Que souhaitez-vous faire à présent ?
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Bouton Améliorer */}
          <button
            className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 active:bg-slate-100 font-semibold text-sm text-slate-900 transition-colors shadow-sm cursor-pointer"
          >
            <svg className="w-4 h-4 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            L'améliorer
          </button>

          {/* Bouton Partager (Principal) */}
          <button
            className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 active:bg-slate-950 font-semibold text-sm text-white transition-colors shadow-md cursor-pointer"
          >
            <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
            Le partager
          </button>
        </div>
      </div>
    </div>
  );
}