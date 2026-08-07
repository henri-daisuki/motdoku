"use client";

import { HelpCircle, BarChart2, Settings, Archive } from "lucide-react"; // Icônes optionnelles
import {getParisDateComponents, getGridIndex} from '@/src/utils/dates'

interface HeaderProps {
  onOpenModalHelp: () => void;
  onOpenModalSettings: () => void;
  onOpenModalStats: () => void;
}

export default function Header({ onOpenModalHelp, onOpenModalSettings, onOpenModalStats }: HeaderProps){
    const { formattedDate } = getParisDateComponents();
    const LAUNCH_DATE = "2026-08-07";
    const gridNumber = getGridIndex(LAUNCH_DATE);

    return (
        <header className="w-full max-w-4xl mx-auto mb-8">
            <div className="w-full max-w-4xl mx-auto px-0 sm:px-4 py-3 mb-2 border-b border-gray-200/80 dark:border-gray-800 flex items-center justify-between relative">
                <nav>
                    <ul className="flex items-center gap-1 sm:gap-2">
                        <li>
                            <button 
                                className="p-2 text-gray-900 hover:text-white hover:bg-black rounded-lg transition-colors flex items-center gap-1.5 text-sm font-medium cursor-pointer"
                                aria-label="Statistiques"
                                onClick={onOpenModalStats}
                            >
                                <BarChart2 className="w-5 h-5" />
                                <span className="hidden md:inline">Statistiques</span>
                            </button>
                        </li>
                    </ul>
                </nav>

                {/* Titre & Informations de la Grille */}
                <div className="flex text-center px-2 sm:px-4 absolute left-[50%] top-[50%] translate-x-[-50%] translate-y-[-50%]">
                    <p className="text-2xl sm:text-3xl font-black tracking-widest text-black uppercase font-sans">
                        MOTDOKU
                    </p>
                    <p className="text-black">beta</p>
                </div>

                {/* Nav Droite */}
                <nav>
                    <ul className="flex items-center gap-1 sm:gap-2">
                        <li>
                            <button 
                                className="p-2 text-gray-900 hover:text-white hover:bg-black rounded-lg transition-colors flex items-center gap-1.5 text-sm font-medium cursor-pointer"
                                aria-label="Aide"
                                onClick={onOpenModalHelp}
                            >
                                <HelpCircle className="w-5 h-5" />
                                <span className="hidden md:inline">Aide</span>
                            </button>
                        </li>
                    </ul>
                </nav>
            </div>
            <div>
                <h1 className="text-xs text-center sm:text-sm font-medium text-gray-500 mt-0.5 tracking-[.125rem]">
                    Grille N°<span className="font-semibold text-gray-700">{gridNumber}</span> — {formattedDate}
                </h1>
            </div>
        </header>
    );
}