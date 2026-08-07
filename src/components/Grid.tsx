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
    
    const savedSeed = localStorage.getItem('dikodoku_seed');

    if (savedSeed !== seed) {
      localStorage.removeItem('dikodoku_saved_inputs');
      localStorage.setItem('dikodoku_seed', seed);
      setInputs({});
      setStatuses({});
      setCellScores({});
      return;
    }

    const saved = localStorage.getItem('dikodoku_saved_inputs');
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

      if(isGridCompleted(nextStatuses)) {
        let noDuplicates = false
        let updatedTotalScore = Object.values(nextScores).reduce((acc, s) => acc + s, 0); 

        if(new Set(Object.values(parsedInputs)).size == Object.values(parsedInputs).length) {
          noDuplicates = true
          updatedTotalScore = updatedTotalScore + 25
        }
        
        onWin(updatedTotalScore, noDuplicates);
      }
    }
  }, [columnNumber, rowNumber, gridRules]);

  // Sauvegarde automatique
  useEffect(() => {
    if (isMounted) {
      localStorage.setItem('dikodoku_saved_inputs', JSON.stringify(inputs));
    }
  }, [inputs, isMounted]);

  // Saisie utilisateur
  const handleInputChange = (cellKey: string, value: string) => {
    const formattedValue = value.trim().toUpperCase();
    setInputs((prev) => ({ ...prev, [cellKey]: formattedValue }));
    setStatuses((prev) => ({ ...prev, [cellKey]: 'idle' }));
    setCellScores((prev) => ({ ...prev, [cellKey]: 0 }));
  };

  const isGridCompleted = (currentStatuses: Record<string, CellStatus>): boolean => {
    return Object.keys(currentStatuses).length ===  totalInputs && Object.values(currentStatuses).every((val, _, arr) => val === 'valid');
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

    if(isGridCompleted(nextStatuses)) {
      let noDuplicates = false
      let updatedTotalScore = Object.values(nextCellScores).reduce((acc, s) => acc + s, 0);

      if(new Set(Object.values(inputs)).size == Object.values(inputs).length) {
        updatedTotalScore = updatedTotalScore + 25
        noDuplicates = true
      }

      onWin(updatedTotalScore, noDuplicates);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, cellKey: string, r: number, c: number) => {
    if (e.key === 'Enter') {
      handleCellValidation(cellKey, r, c)
      // e.target.blur()
    }
  };

  const handleFocus = (e: FocusEvent<HTMLInputElement>) => {
    e.target.select();
  };

  // Calcul du score total mémoïsé
  const totalScore = useMemo(
    () => Object.values(cellScores).reduce((acc, score) => acc + score, 0),
    [cellScores]
  );

  return (
    <div className="w-full max-w-xl mx-auto p-2 sm:p-4">
      <div className={`grid ${GRID_MAP[columnNumber] || 'grid-cols-3'} gap-1.5 sm:gap-3 w-full`}>
        {Array.from({ length: rowNumber * columnNumber }).map((_, index) => {
          const r = Math.floor(index / columnNumber);
          const c = index % columnNumber;
          const cellKey = `cell-r${r}-c${c}`;

          // 1. Case de score
          if (r === 0 && c === 0) {
            return <ScoreBadge key={cellKey} score={totalScore} />;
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

  const statusStylesText = {
    valid: 'block',
    invalid: 'bg-red-200 border-red-500',
    idle: 'hidden',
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
        <p className="text-xs font-semibold text-green-700 mt-1 absolute top-[10px] left-[50%] translate-x-[-50%]">+{score} pts</p>
      )}
    </div>
  );
}