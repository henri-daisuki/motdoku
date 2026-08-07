import { getWordScrabbleScore } from '@/src/utils/scrabbleScore';
import { validateRule } from  '@/src/utils/rulesValidators';
import { Rule } from  '@/src/utils/seededRules';


/**
 * Calcule le score maximum possible pour une grille donnée.
 */
export function calculateMaxGridScore(
  selectedRules: Rule[],
  arrayWords: string[]
): { maxScore: number; bestWordsPerCell: Record<string, { word: string; score: number }> } {
  const halfLength = selectedRules.length / 2;
  let maxScore = 25;
  const bestWordsPerCell: Record<string, { word: string; score: number }> = {};

  for (let r = 0; r < halfLength; r++) {
    for (let c = halfLength; c < selectedRules.length; c++) {
      const rowRuleId = selectedRules[r].id;
      const colRuleId = selectedRules[c].id;

      let maxCellScore = 0;
      let bestWord = '';

      for (let i = 0; i < arrayWords.length; i++) {
        const word = arrayWords[i];

        const isDuplicate = Object.values(bestWordsPerCell).some((item) => item.word.toLowerCase() === word.toLowerCase())

        if (validateRule(rowRuleId, word) && validateRule(colRuleId, word)) {
          const score = getWordScrabbleScore(word);

          if (score > maxCellScore && !isDuplicate) {
            maxCellScore = score;
            bestWord = word;
          }
        }
      }

      const cellKey = `r${r + 1}_c${c - halfLength + 1}`;
      bestWordsPerCell[cellKey] = { word: bestWord, score: maxCellScore };
      maxScore += maxCellScore;
    }
  }

  return { maxScore, bestWordsPerCell };
}