"use client"

import { useState } from 'react';
import Header from "@/src/components/Header";
import Grid from "@/src/components/Grid";
import Modal from "@/src/components/Modal";
import ModalContentHelp from "@/src/components/ModalContentHelp";
import ModalContentStats from "@/src/components/ModalContentStats";
import ModalContentSettings from "@/src/components/ModalContentSettings";

interface GameClientProps {
  selectedRules: any;
  rowNumber: number;
  columnNumber: number;
  seedHash: string;
  maxScore: number;
  noDuplicates: boolean,
  bestWordsPerCell: Record<string, { word: string; score: number }>;
  wordsSet: any;
}

export default function GameClient({
  selectedRules,
  rowNumber,
  columnNumber,
  seedHash,
  maxScore,
  noDuplicates,
  bestWordsPerCell,
  wordsSet,
}: GameClientProps) {
  const [isWon, setIsWon] = useState(false);
  const [isNoDuplicates, setIsNoDuplicates] = useState(false);
  const [isModalHelpOpen, setIsModalHelpOpen] = useState(false);
  const [isModalSettingsOpen, setIsModalSettingsOpen] = useState(false);
  const [isModalStatsOpen, setIsModalStatsOpen] = useState(false);

  const [score, setScore] = useState<number>(0);

  return (
    <>
        <Header 
          onOpenModalHelp={() => setIsModalHelpOpen(true)}
          onOpenModalSettings={() => setIsModalSettingsOpen(true)}
          onOpenModalStats={() => setIsModalStatsOpen(true)}
        />
        <Grid 
            gridRules={selectedRules} 
            rowNumber={rowNumber} 
            columnNumber={columnNumber} 
            seed={seedHash} 
            wordsSet={wordsSet}
            onWin={(score?: number, isNoDuplicates?: boolean) => {
              setIsWon(true)
              setIsModalStatsOpen(true)
              setIsNoDuplicates(isNoDuplicates ?? false)
              setScore(score ?? 0)
            }}
        />
        {isModalHelpOpen && <Modal title="Aide" onClose={() => setIsModalHelpOpen(false)}>
            <ModalContentHelp />
        </ Modal>}
        {isModalSettingsOpen&& <Modal title="Paramètres" onClose={() => setIsModalSettingsOpen(false)}>
            <ModalContentSettings />
        </ Modal>}
        {isModalStatsOpen && <Modal title={isWon ? "Bien joué !" : "Statistiques"} onClose={() => setIsModalStatsOpen(false)}>
            <ModalContentStats score={isWon ? score : 0} maxScore={maxScore} noDuplicates={isNoDuplicates} onClose={() => setIsModalStatsOpen(false)} />
        </ Modal>}
    </>
  );
}
