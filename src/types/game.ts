export interface Rule {
  id: string,
  label: string,
  description: string,
}

export interface GridSolution {
  selectedRules: Rule[],
  seedHash: string,
}