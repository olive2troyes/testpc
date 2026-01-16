// Import depuis le fichier src/core/types/index.ts
import { GameConfig } from "../types";

export const DEFAULT_GAME_CONFIG: GameConfig = {
  startingTreasury: 50000,
  marketSize: 10000,
  priceRef: 2000,

  // Valeurs par défaut
  fixedCost: 20000,
  salaryPerPerson: 3500,
  recruitmentCost: 1500,
  costUnitBase: 800,

  salesPerSenior: 250,
  marketingImpactFactor: 1.2,
};

export const INITIAL_TEAMS_SETUP = [
  { id: 1, name: "Aventa", color: "#6366f1" },
  { id: 2, name: "Brixton", color: "#10b981" },
  { id: 3, name: "Calyon", color: "#f59e0b" },
  { id: 4, name: "Deltis", color: "#8b5cf6" },
  { id: 5, name: "Elyseo", color: "#ec4899" },
  { id: 6, name: "Farenzo", color: "#06b6d4" },
];
