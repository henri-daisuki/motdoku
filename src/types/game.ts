export interface Rule {
  id: string,
  label: string,
  description: string,
}

export interface GridSolution {
  selectedRules: Rule[],
  seedHash: string,
}

export type Rank = 'bronze' | 'argent' | 'or' | 'diamant';

export interface GameStats {
  date: string,
  score: number,
  rank: number,
}