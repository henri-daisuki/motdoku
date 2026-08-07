import fs from 'fs'
import seedrandom from 'seedrandom'
import { validateRule } from  '@/src/utils/rulesValidators';
import { calculateMaxGridScore } from '@/src/utils/calculateMaxGridScore'

const jsonDataRules = JSON.parse(fs.readFileSync('src/data/rules_test.json', 'utf-8'))
const jsonDataWords = JSON.parse(fs.readFileSync('src/data/DEM.json', 'utf-8'))
const cleanWords = jsonDataWords
.map((w: any) => w.M)
.filter((word: string) => word && !word.includes(' '))
.map((word: string) => word.toLowerCase().trim());

export const wordsSet: Set<string> = new Set(cleanWords);

export interface Rule {
  id: string;
  label: string,
  [key: string]: any;
}

export interface GridSolution {
  selectedRules: Rule[];
  seedHash: string;
}

export function generateSeededRules(numberOfRules: number) {
    let isGridSolvable: boolean = false;
    let increment: number = 0;
    let selectedRules: Array<{ id: string, label: string }> = [];
    let seedHash: string = ""

    while(!isGridSolvable) {
        const arrayRules = [...jsonDataRules]
        seedHash = `${new Date().toISOString().split('T')[0]}_${increment}`
        const seed = seedrandom(seedHash)

        for (let i = arrayRules.length - 1; i > 0; i--) {
            const j = Math.floor(seed() * (i + 1));
            [arrayRules[i], arrayRules[j]] = [arrayRules[j], arrayRules[i]];
        }

        selectedRules = arrayRules.slice(0, numberOfRules);
        isGridSolvable = checkGridSolvability(selectedRules, cleanWords)

        increment = increment + 1
    }

    const { maxScore, bestWordsPerCell } = calculateMaxGridScore(selectedRules, cleanWords);

    console.log(maxScore, bestWordsPerCell)

    return {selectedRules, seedHash, maxScore, bestWordsPerCell}
}

function isRulePairValid(rule1Id: string, rule2Id: string): boolean {
  // 1. Même règle sur ligne et colonne
  if (rule1Id === rule2Id) return false;

  // 2. Redondance Start/End + Contains (ex: starts_with_a + contains_a)
  if (rule1Id.startsWith('starts_with_') && rule2Id.startsWith('contains_')) {
    const letter1 = rule1Id.split('_').pop();
    const letter2 = rule2Id.split('_').pop();
    if (letter1 === letter2) return false; 
  }

  // 3. Empêcher deux règles de longueur en même temps (ex: length_5 + length_min_4)
  if (rule1Id.includes('length') && rule2Id.includes('length')) {
    return false;
  }

  return true;
}

function checkGridSolvability(
    arrayRules: Array<{ id: string }>,
    arrayWords: Array<string>,
    minWordsPerCell: number = 5,
) : boolean {
    const halfArrayRulesLength = arrayRules.length/2

    for (let rowIndex = 0; rowIndex < halfArrayRulesLength; rowIndex++) {
        for (let colIndex = halfArrayRulesLength; colIndex < arrayRules.length; colIndex++) {
            const matchingWords: string[] = [];

            if(!isRulePairValid) {
                return false
            }

            for (let i = arrayWords.length - 1; i >= 0; i--) {
                if( validateRule(arrayRules[rowIndex]?.id, arrayWords[i])
                    && validateRule(arrayRules[colIndex]?.id, arrayWords[i])
                ){
                    matchingWords.push(arrayWords[i]);
                    if (matchingWords.length >= minWordsPerCell) {
                            break;
                    }
                }
            }

            if (matchingWords.length < minWordsPerCell) {
                return false;
            }
        }
    }
    
    return true;
}