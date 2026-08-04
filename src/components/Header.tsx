"use client";

import { HelpCircle, BarChart2, Settings, Archive } from "lucide-react"; // Icônes optionnelles

export default function Header() {
    const today = new Date();

    const formattedDate = today.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: '2-digit'
    });

    function getGridIndex(startDateStr: string): number {
        const startDate = new Date(`${startDateStr}T00:00:00Z`);

        const today = new Date();
        const currentDate = new Date(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()));

        const diffInMs = currentDate.getTime() - startDate.getTime();

        const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

        return diffInDays + 1;
    }

    const LAUNCH_DATE = "2026-01-01";
    const gridNumber = getGridIndex(LAUNCH_DATE);

    return (
        <header className="w-full max-w-4xl mx-auto mb-8">
            <div className="w-full max-w-4xl mx-auto px-0 sm:px-4 py-3 mb-2 border-b border-gray-200/80 dark:border-gray-800 flex items-center justify-between">
                <nav>
                    <ul className="flex items-center gap-1 sm:gap-2">
                        <li>
                            <button 
                                className="p-2 text-gray-600 hover:text-black dark:text-gray-400 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors flex items-center gap-1.5 text-sm font-medium"
                                aria-label="Archives"
                            >
                                <Archive className="w-5 h-5" />
                                <span className="hidden md:inline">Archive</span>
                            </button>
                        </li>
                        <li>
                            <button 
                                className="p-2 text-gray-600 hover:text-black dark:text-gray-400 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors flex items-center gap-1.5 text-sm font-medium"
                                aria-label="Statistiques"
                            >
                                <BarChart2 className="w-5 h-5" />
                                <span className="hidden md:inline">Statistiques</span>
                            </button>
                        </li>
                    </ul>
                </nav>

                {/* Titre & Informations de la Grille */}
                <div className="text-center px-2 sm:px-4">
                    <p className="text-2xl sm:text-3xl font-black tracking-widest text-black uppercase font-sans">
                        MOTDOKU
                    </p>
                </div>

                {/* Nav Droite */}
                <nav>
                    <ul className="flex items-center gap-1 sm:gap-2">
                        <li>
                            <button 
                                className="p-2 text-gray-600 hover:text-black dark:text-gray-400 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors flex items-center gap-1.5 text-sm font-medium"
                                aria-label="Aide"
                            >
                                <HelpCircle className="w-5 h-5" />
                                <span className="hidden md:inline">Aide</span>
                            </button>
                        </li>
                        <li>
                            <button 
                                className="p-2 text-gray-600 hover:text-black dark:text-gray-400 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors flex items-center gap-1.5 text-sm font-medium"
                                aria-label="Paramètres"
                            >
                                <Settings className="w-5 h-5" />
                                <span className="hidden md:inline">Paramètres</span>
                            </button>
                        </li>
                    </ul>
                </nav>
            </div>
            <div>
                <h1 className="text-xs text-center sm:text-sm font-medium text-gray-500 dark:text-gray-400 mt-0.5">
                    Grille N°<span className="font-semibold text-gray-700">{gridNumber}</span> — {formattedDate}
                </h1>
            </div>
        </header>
    );
}