import { cache } from 'react';
import { generateSeededRules, wordsSet} from  '@/src/utils/seededRules';
import GameClient from "@/src/components/GameClient";




export default function Home() {
  const r: number = 4;
  const c: number = 4;

  const getDailyGrid = cache((numberOfRules: number) => {
    return generateSeededRules(numberOfRules);
  });

  const {selectedRules, seedHash, maxScore, bestWordsPerCell} = getDailyGrid((c - 1) + (r- 1));

  return (
    <div className="flex flex-col flex-1 bg-zinc-50 font-sans">
      <main>
        <GameClient 
          selectedRules={selectedRules} 
          rowNumber={r} 
          columnNumber={c} 
          seedHash={seedHash}
          maxScore={maxScore}
          noDuplicates={false}
          bestWordsPerCell={bestWordsPerCell} 
          wordsSet={wordsSet}
        />
        
      </main>
    </div>
  );
}
