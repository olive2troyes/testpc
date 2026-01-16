import { GameConfig, Team } from "../types";

export interface MarketResult {
  teamId: number;
  sales: number;
  marketShare: number;
  lostSales: number;
}

export class MarketEngine {
  static processTurn(
    teams: Team[],
    marketSize: number,
    config: GameConfig
  ): MarketResult[] {
    // 1. Calcul de l'attractivité de chaque équipe
    // Formule : (PrixRef / Prix)^2 * (1 + Log(Pub)) * (1 + Notoriété/100)
    const scores = teams.map((team) => {
      // Sécurité : Prix minimum de 1€ pour éviter division par zéro
      const safePrice = Math.max(1, team.price);

      const priceRatio = Math.pow(config.priceRef / safePrice, 2); // Élasticité prix

      // Impact Pub (rendement décroissant log)
      const marketingImpact =
        1 + (team.comBudget > 0 ? Math.log10(team.comBudget) * 0.1 : 0);

      const notorietyImpact = 1 + team.notoriety / 100;

      const score = priceRatio * marketingImpact * notorietyImpact;
      return { teamId: team.id, score };
    });

    // 2. Total des scores pour calculer les parts de marché théoriques
    const totalScore = scores.reduce((acc, s) => acc + s.score, 0);

    // 3. Distribution des ventes
    return teams.map((team) => {
      const teamScore = scores.find((s) => s.teamId === team.id)?.score || 0;

      // Part de marché théorique
      let marketShare = totalScore > 0 ? teamScore / totalScore : 0;

      // Demande théorique (nombre de clients voulant acheter)
      let demand = Math.round(marketShare * marketSize);

      // Capacité de production (Vendeurs * Ventes max par vendeur)
      const capacity = team.totalSalespeople * config.salesPerSenior;

      // Ventes réelles (limitées par la capacité)
      const sales = Math.min(demand, capacity);

      // Ventes ratées
      const lostSales = demand - sales;

      // Recalcul de la Part de Marché réelle (post-production)
      // Note : C'est une approx, la PDM réelle dépend du total des ventes réelles de tous
      // Mais pour l'affichage stat, on garde souvent la PDM théorique ou on recalcule à la fin.
      // Ici on retourne la PDM basée sur la demande captée vs demande totale du tour

      return {
        teamId: team.id,
        sales: sales,
        marketShare: Number((marketShare * 100).toFixed(1)), // En pourcentage
        lostSales: lostSales,
      };
    });
  }
}
