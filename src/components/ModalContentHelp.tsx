export default function ModalContentHelp() {
  return (
    <div className="max-h-[85vh] overflow-y-auto space-y-6 text-slate-700 dark:text-slate-300">
      {/* Section 1 : Le Principe */}
      <section className="space-y-2">
        <div className="flex items-center gap-2 text-white font-bold text-lg">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 dark:bg-indigo-950 text-sm">
            1
          </span>
          <h3 className="text-slate-900">Le Principe</h3>
        </div>
        <p className="text-slate-900 text-sm leading-relaxed pl-9">
          Complétez les <strong className="text-slate-900 font-semibold">9 cases</strong> de la grille avec des mots de la langue française.
        </p>
        <div className="text-slate-900 ml-9 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed">
          <span className="font-semibold text-slate-900">Exemple :</span> Chaque mot doit valider <span className="underline decoration-slate-900 decoration-2 font-medium">deux règles</span> à la fois (ex. <em>Mot de 5 lettres</em> <strong className="text-slate-900">ET</strong> <em>Commence par un S</em>).
        </div>
      </section>

      {/* Section 2 : Le Calcul des Points */}
      <section className="space-y-2">
        <div className="flex items-center gap-2 text-white font-bold text-lg">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 dark:bg-indigo-950 text-sm">
            2
          </span>
          <h3 className="text-slate-900">Le Calcul des Points</h3>
        </div>
        <p className="text-slate-900 text-sm leading-relaxed pl-9">
          Comme au Scrabble, <strong className="text-slate-900 font-semibold">chaque lettre possède une valeur</strong>. Le score d'un mot correspond à la somme des points de ses lettres.
        </p>

        {/* Mini visuel des jetons de lettres */}
        <div className="ml-9 flex items-center gap-1.5 pt-1">
          <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 border border-slate-300 font-black text-white text-sm shadow-sm">
            M <span className="absolute bottom-0.5 right-1 text-[8px] font-bold">2</span>
          </div>
          <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 border border-slate-300 font-black text-white text-sm shadow-sm">
            0 <span className="absolute bottom-0.5 right-1 text-[8px] font-bold">1</span>
          </div>
          <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 border border-slate-300 font-black text-white text-sm shadow-sm">
            T <span className="absolute bottom-0.5 right-1 text-[8px] font-bold">1</span>
          </div>
          <span className="text-xs font-bold text-emerald-600 pl-2">= 4 pts</span>
        </div>
      </section>

      {/* Section 3 : L'Objectif */}
      <section className="space-y-2">
        <div className="flex items-center gap-2 text-white font-bold text-lg">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 dark:bg-indigo-950 text-sm">
            3
          </span>
          <h3 className="text-slate-900">L'Objectif</h3>
        </div>
        <ul className="text-sm space-y-1.5 pl-9 list-disc list-inside text-slate-900">
          <li>Remplissez l'intégralité de la grille quotidienne.</li>
          <li>Cumulez le maximum de points pour exploser votre score et le partager !</li>
        </ul>
      </section>

      {/* Footer / Timer badge */}
      <div className="pt-2">
        <div className="flex items-center justify-center gap-2 rounded-xl bg-indigo-50 border border-indigo-100 p-3 text-xs font-medium text-indigo-700">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
           Une nouvelle grille est disponible chaque jour à minuit (heure de Paris) !
        </div>
      </div>
    </div>
  );
}