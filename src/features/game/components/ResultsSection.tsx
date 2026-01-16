import React from "react";
import { useGameStore } from "../../../store/useGameStore";
import { useMultiplayer } from "../../../context/MultiplayerContext";
import { FinancialReport } from "./FinancialReport";
import { GameCharts } from "./GameCharts";
import { TeamTabs } from "../../../components/ui/TeamTabs";
import { ArrowRight, Trophy } from "lucide-react";

export const ResultsSection = () => {
  const { turn, startNextRound, gameMode } = useGameStore();
  const { p2pMode, sendMessage } = useMultiplayer();

  // Seul l'hôte (online) ou n'importe qui en Local peut passer au tour suivant
  const amIHost =
    (gameMode === "online" && p2pMode === "host") || gameMode === "local";

  const handleNextRound = () => {
    startNextRound();
    if (gameMode === "online" && p2pMode === "host") {
      sendMessage({ type: "START_NEXT_ROUND" });
    }
  };

  return (
    // CONTENEUR MAÎTRE : Force 100% de largeur/hauteur et padding interne
    <div className="h-full w-full flex flex-col gap-4">
      {/* 1. HEADER (Hauteur Fixe) */}
      <div className="h-16 shrink-0 flex items-center justify-between bg-slate-900/90 px-4 rounded-2xl border border-white/10 shadow-xl backdrop-blur-md z-10">
        <div className="flex items-center gap-3">
          <div className="bg-amber-500/20 p-2 rounded-lg border border-amber-500/30">
            <Trophy className="w-5 h-5 text-amber-500" />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-lg font-bold text-white leading-tight">
              Résultats
            </h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
              Mois #{turn}
            </p>
          </div>
        </div>

        {/* ONGLETS : Uniquement en LOCAL */}
        <div className="flex-1 flex justify-center px-4 min-w-0 overflow-hidden">
          {gameMode === "local" && <TeamTabs />}
        </div>

        {amIHost && (
          <button
            onClick={handleNextRound}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl font-bold text-sm transition-all shadow-lg shadow-indigo-500/20 active:scale-95"
          >
            <span className="hidden sm:inline">Mois Suivant</span>{" "}
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* 2. CORPS (Prend TOUT l'espace restant) */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row gap-4 overflow-hidden">
        {/* Colonne GAUCHE : Rapport (Largeur Fixe 340px sur PC, pleine largeur sur mobile) */}
        <div className="lg:w-[360px] h-full flex flex-col min-h-0 shrink-0">
          <FinancialReport />
        </div>

        {/* Colonne DROITE : Graphiques (Flexible + Conteneur strict) */}
        <div className="flex-1 h-full min-h-0 bg-slate-900/20 rounded-2xl border border-white/5 p-2 relative">
          <GameCharts />
        </div>
      </div>
    </div>
  );
};
