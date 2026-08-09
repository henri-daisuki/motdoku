import { getWordScrabbleScore } from '@/src/utils/scrabbleScore';
import { validateRule } from  '@/src/utils/rulesValidators';
import { Rule } from '@/src/types/game'


/**
 * Calcule le score maximum possible pour une grille donnée.
 */
export function calculateMaxGridScore(
  selectedRules: Rule[],
  arrayWords: string[]
): { 
  maxScore: number, 
  bestWordsPerCell: Record<string, { word: string; score: number }> 
} {
  const halfLength = selectedRules.length / 2
  let maxScore = 25
  const bestWordsPerCell: Record<string, { word: string; score: number }> = {}
  const usedWords = new Set<string>()

  for (let r = 0; r < halfLength; r++) {
    for (let c = halfLength; c < selectedRules.length; c++) {
      const rowRuleId = selectedRules[r].id
      const colRuleId = selectedRules[c].id

      let maxCellScore = 0
      let bestWord = ''

      for (let i = 0; i < arrayWords.length; i++) {
        const word = arrayWords[i];

        if (usedWords.has(word)) {
          continue
        }

        if (validateRule(rowRuleId, word) && validateRule(colRuleId, word)) {
          const score = getWordScrabbleScore(word)

          if (score > maxCellScore) {
            maxCellScore = score
            bestWord = word
          }
        }
      }

      if(bestWord) {
        usedWords.add(bestWord)
      }

      const cellKey = `r${r + 1}_c${c - halfLength + 1}`
      bestWordsPerCell[cellKey] = { word: bestWord, score: maxCellScore }
      maxScore += maxCellScore
    }
  }

  return { maxScore, bestWordsPerCell }
}
