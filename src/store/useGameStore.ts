import { create } from "zustand";
import { GameConfig, Team } from "../core/types";
import {
  DEFAULT_GAME_CONFIG,
  INITIAL_TEAMS_SETUP,
} from "../core/constants/gameRules";
import { MarketEngine } from "../core/engines/MarketEngine";
import { FinanceEngine } from "../core/engines/FinanceEngine";
import { BotEngine } from "../core/engines/BotEngine";

export interface Player {
  id: string;
  name: string;
  teamId: number;
}

interface GameState {
  config: GameConfig;
  turn: number;
  phase:
    | "home"
    | "setup"
    | "host_lobby"
    | "client_lobby"
    | "decision"
    | "results"
    | "host_results";
  gameMode: "local" | "online";
  teams: Team[];
  players: Player[];
  history: { turn: number; teams: Team[] }[];
  activeTeamId: number;
  myClientTeamId: number | null;
  readyTeams: number[];

  // Actions
  chooseLocalGame: () => void;
  chooseOnlineGame: () => void;
  setPhase: (phase: GameState["phase"]) => void;
  backToHome: () => void;
  resetGame: () => void;
  hardReset: () => void; // <--- Nouvelle fonction

  updateTeamDecisions: (teamId: number, decisions: Partial<Team>) => void;
  toggleTeamStatus: (teamId: number) => void;
  startGame: () => void;
  setActiveTeam: (id: number) => void;
  addPlayer: (player: Player) => void;
  setMyClientTeamId: (id: number) => void;
  setPrice: (id: number, v: number) => void;
  setMarketing: (id: number, v: number) => void;
  setHiring: (id: number, v: number) => void;
  toggleStudy: (tId: number, sId: string, cost: number) => void;
  runTurn: () => void;
  startNextRound: () => void;
}

const safeNum = (val: number) => (isNaN(val) ? 0 : val);

const createInitialTeams = (config: GameConfig): Team[] => {
  const baseTreasury = config.startingTreasury || 50000;
  return INITIAL_TEAMS_SETUP.map((setup) => ({
    id: setup.id,
    name: setup.name,
    color: setup.color,
    isBot: setup.id !== 1,
    isActive: true,
    treasury: baseTreasury,
    loanAmount: 0,
    totalSalespeople: 2,
    newHires: 0,
    price: config.priceRef || 2000,
    comBudget: 5000,
    notoriety: 10,
    investment1: "none",
    investment2: "none",
    purchasedStudies: [],
    stats: {
      ca: 0,
      result: 0,
      marketShare: 0,
      sales: 0,
      lostSales: 0,
      occupationRate: 0,
      productionCosts: 0,
      payrollCosts: 0,
      marketingCosts: 0,
      taxes: 0,
    },
  }));
};

export const useGameStore = create<GameState>((set, get) => ({
  config: DEFAULT_GAME_CONFIG,
  turn: 1,
  phase: "home",
  teams: createInitialTeams(DEFAULT_GAME_CONFIG),
  players: [],
  history: [],
  activeTeamId: 1,
  myClientTeamId: null,
  readyTeams: [],
  gameMode: "local",

  chooseLocalGame: () => set({ phase: "setup", gameMode: "local" }),
  chooseOnlineGame: () =>
    set({ phase: "host_lobby", gameMode: "online", players: [] }),
  setPhase: (p) => set({ phase: p }),

  // --- CORRECTION ANTI-DOUBLONS ICI ---
  addPlayer: (player) =>
    set((state) => {
      // Si un joueur avec cette ID d'équipe existe déjà, on ne l'ajoute pas
      if (state.players.some((p) => p.teamId === player.teamId)) {
        return state;
      }
      return {
        players: [...state.players, player],
        teams: state.teams.map((t) =>
          t.id === player.teamId ? { ...t, isBot: false, isActive: true } : t
        ),
      };
    }),

  setMyClientTeamId: (id) => set({ myClientTeamId: id }),

  backToHome: () =>
    set({ phase: "home", players: [], myClientTeamId: null, readyTeams: [] }),

  resetGame: () =>
    set({
      turn: 1,
      phase: "home",
      history: [],
      teams: createInitialTeams(DEFAULT_GAME_CONFIG),
      activeTeamId: 1,
      players: [],
      myClientTeamId: null,
      readyTeams: [],
    }),

  // Nouvelle fonction bourrin pour nettoyer si ça bug
  hardReset: () => {
    set({
      phase: "home",
      players: [],
      readyTeams: [],
      teams: createInitialTeams(DEFAULT_GAME_CONFIG),
    });
    // On force aussi le rechargement de la page pour nettoyer les sockets
    window.location.reload();
  },

  toggleTeamStatus: (id) =>
    set((state) => {
      const isTaken = state.players.some((p) => p.teamId === id);
      if (isTaken) return state;
      return {
        teams: state.teams.map((t) => {
          if (t.id !== id) return t;
          if (t.isActive && !t.isBot)
            return { ...t, isBot: true, isActive: true };
          if (t.isActive && t.isBot)
            return { ...t, isBot: false, isActive: false };
          return { ...t, isBot: false, isActive: true };
        }),
      };
    }),

  handleHello: (clientId) => {
    return null;
  }, // Simplifié pour online

  updateTeamDecisions: (teamId, decisions) =>
    set((state) => ({
      teams: state.teams.map((t) =>
        t.id === teamId ? { ...t, ...decisions } : t
      ),
      readyTeams: state.readyTeams.includes(teamId)
        ? state.readyTeams
        : [...state.readyTeams, teamId],
    })),

  startGame: () => set({ phase: "decision", activeTeamId: 1, readyTeams: [] }),
  setActiveTeam: (id) => set({ activeTeamId: id }),
  setPrice: (id, v) => get().updateTeamDecisions(id, { price: v }),
  setMarketing: (id, v) => get().updateTeamDecisions(id, { comBudget: v }),
  setHiring: (id, v) => get().updateTeamDecisions(id, { newHires: v }),

  toggleStudy: (teamId, studyId, cost) => {
    const state = get();
    const team = state.teams.find((t) => t.id === teamId);
    if (!team) return;
    const isBought = team.purchasedStudies.includes(studyId);
    let newStudies = isBought
      ? team.purchasedStudies.filter((id) => id !== studyId)
      : [...team.purchasedStudies, studyId];
    if (!isBought && team.treasury < cost) return;
    const treasuryChange = isBought ? cost : -cost;
    get().updateTeamDecisions(teamId, {
      purchasedStudies: newStudies,
      treasury: team.treasury + treasuryChange,
    });
  },

  runTurn: () => {
    const { teams, config, turn, history } = get();
    const teamsWithDecisions = teams.map((team) =>
      team.isActive && team.isBot
        ? { ...team, ...BotEngine.getBotDecision(team, config, turn) }
        : team
    );
    const activeTeams = teamsWithDecisions.filter((t) => t.isActive);
    const marketResults = MarketEngine.processTurn(
      activeTeams,
      config.marketSize,
      config
    );
    const nextTeams = teamsWithDecisions.map((team) => {
      if (!team.isActive) return team;
      const marketData = marketResults.find((m) => m.teamId === team.id)!;
      const financeData = FinanceEngine.calculateResult(
        team,
        marketData.sales,
        config
      );
      const gain = team.comBudget > 0 ? Math.log10(team.comBudget) : 0;
      const erosion = team.notoriety * 0.1;
      const nextNotoriety = Math.min(
        100,
        Math.max(1, team.notoriety + gain - erosion)
      );
      const totalSalespeople = Math.max(
        1,
        team.totalSalespeople + team.newHires
      );
      const capacity = totalSalespeople * config.salesPerSenior;
      const occupationRate =
        capacity > 0 ? (marketData.sales / capacity) * 100 : 0;
      return {
        ...team,
        treasury: safeNum(team.treasury + financeData.result),
        notoriety: safeNum(nextNotoriety),
        totalSalespeople,
        newHires: 0,
        stats: {
          ca: safeNum(financeData.ca),
          result: safeNum(financeData.result),
          marketShare: safeNum(marketData.marketShare),
          sales: safeNum(marketData.sales),
          lostSales: safeNum(marketData.lostSales),
          occupationRate: safeNum(occupationRate),
          productionCosts: safeNum(financeData.details.prod),
          payrollCosts: safeNum(financeData.details.payroll),
          marketingCosts: safeNum(financeData.details.marketing),
          taxes: safeNum(financeData.details.taxes),
        },
      };
    });
    set({
      teams: nextTeams,
      history: [
        ...history,
        { turn, teams: JSON.parse(JSON.stringify(nextTeams)) },
      ],
      readyTeams: [],
    });
  },

  startNextRound: () =>
    set((s) => ({
      turn: s.turn + 1,
      phase: "decision",
      teams: s.teams.map((t) => ({ ...t, purchasedStudies: [] })),
    })),
}));
