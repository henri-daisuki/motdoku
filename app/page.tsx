import { cache } from 'react';
import { generateSeededRules, wordsSet} from  '@/src/utils/seededRules';
import Header from "@/src/components/Header";
import GameClient from "@/src/components/GameClient";




export default function Home() {
  const r: number = 4;
  const c: number = 4;

  const getDailyGrid = cache((numberOfRules: number) => {
    return generateSeededRules(numberOfRules);
  });

  const {selectedRules, seedHash} = getDailyGrid((c - 1) + (r- 1));

  return (
    <div className="flex flex-col flex-1 bg-zinc-50 font-sans">
      <main>
        <Header />
        <GameClient 
          selectedRules={selectedRules} 
          rowNumber={r} 
          columnNumber={c} 
          seedHash={seedHash} 
          wordsSet={wordsSet} 
        />
      </main>
    </div>
  );
}
