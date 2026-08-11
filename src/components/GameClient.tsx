"use client"

import { useState, useEffect } from 'react';
import { Rule } from '@/src/types/game'
import { generateSeededRules, wordsSet} from  '@/src/utils/seededRules';

import Header from "@/src/components/Header";
import Footer from "@/src/components/Footer";
import Grid from "@/src/components/Grid";
import Modal from "@/src/components/Modal";
import ModalContentHelp from "@/src/components/ModalContentHelp";
import ModalContentStats from "@/src/components/ModalContentStats";
import ModalContentSettings from "@/src/components/ModalContentSettings";

interface GameClientProps {
  selectedRules: Rule[];
  rowNumber: number;
  columnNumber: number;
  seedHash: string; 
  maxScore: number;
  wordsSet: Set<string>;
}

export default function GameClient({
  selectedRules,
  rowNumber,
  columnNumber,
  seedHash,
  maxScore,
  wordsSet,
}: GameClientProps) {
  const [isWon, setIsWon] = useState(false);
  const [isNoDuplicates, setIsNoDuplicates] = useState(false);

  type ModalType = 'help' | 'settings' | 'stats' | null;
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  const [score, setScore] = useState<number>(0);
  const [playerHash, setPlayerHash] = useState<string>("");

  useEffect(() => {
    let hash = localStorage.getItem('motdoku_player_hash')

    if (!hash) {
      hash = crypto.randomUUID();
      localStorage.setItem('motdoku_player_hash', hash);
    }

    setPlayerHash(hash);
    
    fetch("/api/player", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          playerHash: hash,
        }),
    }).catch(console.error);
  }, []);

  return (
    <>
        <Header 
          onOpenModalHelp={() => setActiveModal('help')}
          onOpenModalSettings={() => setActiveModal('settings')}
          onOpenModalStats={() => setActiveModal('stats')}
        />
        <main className='flex-1 flex items-center justify-center p-4'>
          <Grid 
              gridRules={selectedRules} 
              rowNumber={rowNumber} 
              columnNumber={columnNumber} 
              seed={seedHash} 
              wordsSet={wordsSet}
              onWin={(score?: number, isNoDuplicates?: boolean) => {
                setIsWon(true)
                setActiveModal('stats')
                setIsNoDuplicates(isNoDuplicates ?? false)
                setScore(score ?? 0)
              }}
          />
        </main>
        <Footer />

        {activeModal === 'help' && <Modal title="Aide" onClose={() => setActiveModal(null)}>
            <ModalContentHelp />
        </ Modal>}
        {activeModal === 'settings' && <Modal title="Paramètres" onClose={() => setActiveModal(null)}>
            <ModalContentSettings />
        </ Modal>}
        {activeModal === 'stats' && <Modal title={isWon ? "Bien joué !" : "Statistiques"} onClose={() => setActiveModal(null)}>
            <ModalContentStats score={isWon ? score : 0} maxScore={maxScore} noDuplicates={isNoDuplicates} isWon={isWon} playerHash={playerHash} onClose={() => setActiveModal(null)} />
        </ Modal>}
    </>
  );
}
