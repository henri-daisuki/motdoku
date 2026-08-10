"use client";

import { useState, useEffect, FocusEvent, KeyboardEvent, useMemo } from 'react';
import { validateRule } from '@/src/utils/rulesValidators';
import { getWordScrabbleScore } from '@/src/utils/scrabbleScore';

interface GridProps {
  gridRules: Array<{ id: string; label: string; description: string }>;
  columnNumber: number;
  rowNumber: number;
  seed: string;
  wordsSet: Set<string>;
  onWin: (totalScore?: number, isNoDuplicates?: boolean) => void;
}

type CellStatus = 'idle' | 'valid' | 'invalid';

const GRID_MAP: Record<number, string> = {
  3: 'grid-cols-3',
  4: 'grid-cols-4',
  5: 'grid-cols-5',
};

export default function Grid({ gridRules, columnNumber, rowNumber, seed, wordsSet, onWin }: GridProps) {
  const totalRowRules = rowNumber - 1;
  const totalInputs = (columnNumber - 1) * (rowNumber - 1) 

  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [statuses, setStatuses] = useState<Record<string, CellStatus>>({});
  const [cellScores, setCellScores] = useState<Record<string, number>>({});
  const [isMounted, setIsMounted] = useState(false);

  // Fonction utilitaire pour valider un mot selon les règles de la ligne et de la colonne
  const checkCellValidation = (word: string, r: number, c: number) => {
    if (!word) return { isValid: false, score: 0 };

    const rowRule = gridRules[r - 1];
    const colRule = gridRules[totalRowRules + (c - 1)];

    if (!rowRule || !colRule) return { isValid: false, score: 0 };

    const isValid = wordsSet.has(word.toLowerCase().trim()) && validateRule(rowRule.id, word) && validateRule(colRule.id, word);
    const score = isValid ? getWordScrabbleScore(word) : 0;

    return { isValid, score };
  };

  // Chargement initial depuis LocalStorage
  useEffect(() => {
    setIsMounted(true);
    
    const savedSeed = localStorage.getItem('motdoku_seed');

    if (savedSeed !== seed) {
      localStorage.removeItem('motdoku_saved_inputs');
      localStorage.setItem('motdoku_seed', seed);
      setInputs({});
      setStatuses({});
      setCellScores({});
      return;
    }

    const saved = localStorage.getItem('motdoku_saved_inputs');
    if (saved) {
      const parsedInputs: Record<string, string> = JSON.parse(saved);
      setInputs(parsedInputs);

      const nextStatuses: Record<string, CellStatus> = {};
      const nextScores: Record<string, number> = {};

      for (let r = 1; r < rowNumber; r++) {
        for (let c = 1; c < columnNumber; c++) {
          const cellKey = `cell-r${r}-c${c}`;
          const word = parsedInputs[cellKey];

          if (word) {
            const { isValid, score } = checkCellValidation(word, r, c);
            nextStatuses[cellKey] = isValid ? 'valid' : 'invalid';
            nextScores[cellKey] = score;
          }
        }
      }

      setStatuses(nextStatuses);
      setCellScores(nextScores);

      const {isGridCompletedAndValid, hasGridNoDuplicateWords, finalScore} = isGridCompleted(nextStatuses, parsedInputs, Object.values(nextScores).reduce((acc, s) => acc + s, 0))

      if(isGridCompletedAndValid) {
        onWin(finalScore, hasGridNoDuplicateWords);
      }
    }
  }, [columnNumber, rowNumber, gridRules, seed, wordsSet]);

  // Sauvegarde automatique
  useEffect(() => {
    if (isMounted) {
      localStorage.setItem('motdoku_saved_inputs', JSON.stringify(inputs));
    }
  }, [inputs, isMounted]);

  // Saisie utilisateur
  const handleInputChange = (cellKey: string, value: string) => {
    const formattedValue = value.trim().toUpperCase();
    setInputs((prev) => ({ ...prev, [cellKey]: formattedValue }));
    setStatuses((prev) => ({ ...prev, [cellKey]: 'idle' }));
    setCellScores((prev) => ({ ...prev, [cellKey]: 0 }));
  };

  const isGridCompleted = (currentStatuses: Record<string, CellStatus>, words: Record<string, string>, score: number) => {
    const bonus = 25;
    let finalScore = score;

    const isGridCompletedAndValid = Object.keys(currentStatuses).length ===  totalInputs && Object.values(currentStatuses).every((val, _, arr) => val === 'valid');
    const hasGridNoDuplicateWords = new Set(Object.values(words)).size == Object.values(words).length;

    if(isGridCompletedAndValid && hasGridNoDuplicateWords) {
      finalScore = score + bonus
    }

    return {isGridCompletedAndValid, hasGridNoDuplicateWords, finalScore}
  };

  // Validation au Blur ou à la touche Enter
  const handleCellValidation = (cellKey: string, rowIndex: number, colIndex: number) => {
    const word = inputs[cellKey];

    if (!word) return;

    const { isValid, score } = checkCellValidation(word, rowIndex, colIndex);
    const cellStatus: CellStatus = isValid ? 'valid' : 'invalid';

    const nextStatuses = {
      ...statuses,
      [cellKey]: cellStatus,
    };

    const nextCellScores = {
      ...cellScores,
      [cellKey]: score,
    };

    setStatuses(nextStatuses);
    setCellScores(nextCellScores);

    const {isGridCompletedAndValid, hasGridNoDuplicateWords, finalScore} = isGridCompleted(nextStatuses, inputs, Object.values(nextCellScores).reduce((acc, s) => acc + s, 0))

    if(isGridCompletedAndValid) {
      onWin(finalScore, hasGridNoDuplicateWords);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, cellKey: string, r: number, c: number) => {
    if (e.key === 'Enter') {
      handleCellValidation(cellKey, r, c)
    }
  };

  const handleFocus = (e: FocusEvent<HTMLInputElement>) => {
    e.target.select();
  };

  const displayScore = useMemo(() => {
    const baseScore = Object.values(cellScores).reduce((acc, score) => acc + score, 0);
    const { finalScore } = isGridCompleted(statuses, inputs, baseScore);
    return finalScore;
  }, [cellScores, statuses, inputs, totalInputs]);

  return (
    <div className="w-full max-w-xl mx-auto p-2 sm:p-4">
      <div className={`grid ${GRID_MAP[columnNumber] || 'grid-cols-3'} gap-1.5 sm:gap-3 w-full`}>
        {Array.from({ length: rowNumber * columnNumber }).map((_, index) => {
          const r = Math.floor(index / columnNumber);
          const c = index % columnNumber;
          const cellKey = `cell-r${r}-c${c}`;

          // 1. Case de score
          if (r === 0 && c === 0) {
            return <ScoreBadge key={cellKey} score={displayScore} />;
          }

          // 2. Cases d'en-tête (Lignes & Colonnes)
          if (r === 0 || c === 0) {
            const label = r === 0 
              ? gridRules[totalRowRules + (c - 1)]?.label 
              : gridRules[r - 1]?.label;

            const description = r === 0 
              ? gridRules[totalRowRules + (c - 1)]?.description
              : gridRules[r - 1]?.description;

            return <HeaderCell key={cellKey} label={label || ''} description={description || ''} />;
          }

          // 3. Cases de saisie de la grille
          return (
            <InputCell
              key={cellKey}
              value={inputs[cellKey] || ''}
              status={statuses[cellKey] || 'idle'}
              score={cellScores[cellKey] || 0}
              onFocus={(e) => handleFocus(e)}
              onChange={(val) => handleInputChange(cellKey, val)}
              onValidate={() => handleCellValidation(cellKey, r, c)}
              onKeyDown={(e) => handleKeyDown(e, cellKey, r, c)}
            />
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                          SOUS-COMPOSANTS DE RENDU                          */
/* -------------------------------------------------------------------------- */

function ScoreBadge({ score }: { score: number }) {
  return (
    <div className="aspect-square w-full bg-white text-black border rounded flex flex-col items-center justify-center" title="Le calcul du score est basé sur celui des lettres du scrabble.">
      <span className="text-xs text-gray-500 font-bold uppercase">Score</span>
      <p className="text-2xl font-black text-indigo-600">{score}</p>
    </div>
  );
}

function HeaderCell({ label, description }: { label: string, description: string }) {
  return (
    <div className="aspect-square w-full bg-[#F5F5F5] text-black rounded flex items-center justify-center p-2" title={description}>
      <p className="text-center font-bold uppercase text-[10px] sm:text-xs md:text-sm line-clamp-3 leading-tight select-none">{label}</p>
    </div>
  );
}

interface InputCellProps {
  value: string;
  status: CellStatus;
  score: number;
  onFocus: (e: FocusEvent<HTMLInputElement>) => void;
  onChange: (value: string) => void;
  onValidate: () => void;
  onKeyDown: (e: KeyboardEvent<HTMLInputElement>) => void;
}

function InputCell({ value, status, score, onFocus, onChange, onValidate, onKeyDown }: InputCellProps) {
  const statusStylesCell = {
    valid: 'bg-green-200 border-green-500',
    invalid: 'bg-red-200 border-red-500',
    idle: 'bg-white',
  };
  
  const statusStylesInput = {
    valid: 'opacity-[0]',
    invalid: 'opacity-[0]',
    idle: 'bg-white opacity-[1]',
  };

  return (
    <div className={`relative aspect-square w-full bg-[#F7F7F7] border text-black p-2 rounded flex flex-col items-center justify-center ${statusStylesCell[status]}`}>
      <input
        value={value}
        onFocus={onFocus}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onValidate}
        onKeyDown={onKeyDown}
        className={`peer w-full h-full p-2 text-s text-center font-bold uppercase transition-colors ${statusStylesInput[status]} focus:opacity-[1]`}
        type="text"
      />
      <p className="w-full h-full p-2 text-s text-center font-bold uppercase break-all absolute top-[0px] left-[50%] translate-x-[-50%] flex flex-col items-center justify-center pointer-events-none peer-focus:hidden">{value}</p>
      {status === 'valid' && (
        <p className="text-xs font-semibold text-green-700 mt-1 absolute top-[10px] left-[50%] translate-x-[-50%] hidden sm:block">+{score} pts</p>
      )}
    </div>
  );
}