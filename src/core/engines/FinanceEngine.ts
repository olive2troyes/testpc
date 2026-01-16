import { GameConfig, Team } from "../types";

export class FinanceEngine {
  static calculateResult(team: Team, sales: number, config: GameConfig) {
    // 1. SÉCURISATION DES ENTRÉES (Si une valeur manque, on utilise une valeur par défaut)
    const safeSales = isNaN(sales) ? 0 : sales;
    const price = isNaN(team.price) ? 2000 : team.price;

    // Coûts unitaires (avec fallback de sécurité)
    const prodCostUnit = config.productionCost || 800;
    const salary = config.salesSalary || 2500;
    const fixed = config.fixedCost || 15000;
    const recruitCost = config.recruitmentCost || 3000;

    // 2. CALCULS
    // Chiffre d'Affaires
    const ca = safeSales * price;

    // Coûts de Production (Ventes * Coût unitaire)
    const productionCosts = safeSales * prodCostUnit;

    // Masse Salariale (Nb Vendeurs * Salaire)
    // On s'assure que totalSalespeople est au moins 1
    const staff = Math.max(1, team.totalSalespeople);
    const payrollCosts = staff * salary;

    // Coût Recrutement (Seulement si embauche > 0)
    const hiringCosts = team.newHires > 0 ? team.newHires * recruitCost : 0;

    // Marketing
    const marketingCosts = team.comBudget || 0;

    // 3. RÉSULTATS
    const totalCosts =
      productionCosts + payrollCosts + marketingCosts + hiringCosts + fixed;
    const resultBeforeTax = ca - totalCosts;

    // Impôts (30% sur les bénéfices)
    const taxes = resultBeforeTax > 0 ? resultBeforeTax * 0.3 : 0;

    const result = resultBeforeTax - taxes;

    return {
      ca,
      result,
      details: {
        prod: productionCosts,
        payroll: payrollCosts,
        marketing: marketingCosts,
        taxes,
        hiring: hiringCosts,
      },
    };
  }
}
