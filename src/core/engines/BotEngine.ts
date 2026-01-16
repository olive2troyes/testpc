// src/core/engines/BotEngine.ts
import { Team, GameConfig } from "../types";

export class BotEngine {
  /**
   * Calcule les décisions pour un Bot donné
   */
  static getBotDecision(
    bot: Team,
    config: GameConfig,
    turn: number
  ): Partial<Team> {
    const decisions: Partial<Team> = {};

    // 1. STRATÉGIE DE PRIX
    // Si le bot a trop de stock (part de marché faible), il baisse son prix.
    // S'il vend tout trop vite, il monte son prix pour faire plus de marge.
    const currentOccupation = bot.stats.occupationRate;

    if (currentOccupation > 95) {
      // Surchauffe : On monte le prix pour calmer la demande et gagner plus
      decisions.price = Math.min(5000, bot.price + 50);
    } else if (currentOccupation < 70) {
      // Pas assez de clients : On baisse le prix (mais pas en dessous du coût de revient + marge min)
      decisions.price = Math.max(1200, bot.price - 50);
    } else {
      // Stable : On suit légèrement l'inflation ou on ne bouge pas
      decisions.price = bot.price;
    }

    // 2. STRATÉGIE RH (Embauche/Licenciement)
    // Si on est riche et qu'on sature, on embauche.
    // Si on perd de l'argent et qu'on a trop de monde, on licencie.
    const canAffordHiring = bot.treasury > config.startingTreasury * 0.2; // Garder un matelas de sécurité

    if (currentOccupation > 90 && canAffordHiring) {
      // On embauche 1 personne
      decisions.newHires = 1;
    } else if (currentOccupation < 50 && bot.totalSalespeople > 2) {
      // On licencie 1 personne si on en a plus que 2
      decisions.newHires = -1;
    } else {
      decisions.newHires = 0;
    }

    // 3. STRATÉGIE MARKETING
    // Investir environ 5% à 10% du CA précédent en pub, ou un minimum si début de partie
    const targetBudget = Math.max(2000, bot.stats.ca * 0.08);

    // Lisser le budget pour éviter des sauts énormes
    if (bot.treasury > 10000) {
      decisions.comBudget = Math.round(targetBudget);
    } else {
      // En crise, on coupe la pub
      decisions.comBudget = 1000;
    }

    return decisions;
  }
}
