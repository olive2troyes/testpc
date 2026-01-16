export interface TeamStats {
  ca: number;
  result: number;
  marketShare: number;
  sales: number;
  lostSales: number;
  occupationRate: number;
  productionCosts: number;
  payrollCosts: number;
  marketingCosts: number;
  taxes: number;
}

export interface Team {
  id: number;
  name: string;
  color: string;
  isBot: boolean;
  isActive: boolean;

  // État Financier
  treasury: number;
  loanAmount: number;

  // Décisions
  price: number;
  comBudget: number;
  totalSalespeople: number;
  newHires: number;

  // Paramètres Avancés
  notoriety: number;
  investment1: "none" | "low" | "high";
  investment2: "none" | "low" | "high";
  purchasedStudies: string[];

  // Résultats
  stats: TeamStats;
}

export interface GameConfig {
  startingTreasury: number;
  marketSize: number;
  priceRef: number;

  // Coûts (Ajoutés pour corriger l'erreur TypeScript)
  fixedCost: number;
  salaryPerPerson: number;
  recruitmentCost: number;
  costUnitBase: number;

  // Paramètres Moteur
  salesPerSenior: number;
  marketingImpactFactor: number;
}
