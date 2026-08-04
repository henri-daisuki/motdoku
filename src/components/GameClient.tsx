"use client"

import { useState } from 'react';
import Grid from "@/src/components/Grid";
import ModalWin from "@/src/components/ModalWin";

interface GameClientProps {
  selectedRules: any;
  rowNumber: number;
  columnNumber: number;
  seedHash: string;
  wordsSet: any;
}

export default function GameClient({
  selectedRules,
  rowNumber,
  columnNumber,
  seedHash,
  wordsSet,
}: GameClientProps) {
  const [isWon, setIsWon] = useState(false);

  return (
    <>
        <Grid 
            gridRules={selectedRules} 
            rowNumber={rowNumber} 
            columnNumber={columnNumber} 
            seed={seedHash} 
            wordsSet={wordsSet}
            onWin={() => setIsWon(true)}
        />
        {isWon && <ModalWin />}
    </>
  );
}
