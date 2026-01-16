import React from "react";
import { CheckCircle } from "lucide-react";
import { useGameStore } from "../../store/useGameStore";
import { TeamCard } from "./components/TeamCard";
import { GameHeader } from "./components/GameHeader";
import { TeamTabs } from "../../components/ui/TeamTabs";
import { ResultsSection } from "./components/ResultsSection";

export const LocalGameSession = () => {
  const { teams, activeTeamId, turn, phase, runTurn, setPhase, backToHome } =
    useGameStore();

  const isResultsPhase = phase === "results";
  const activeTeam = teams.find((t) => t.id === activeTeamId) || teams[0];

  const handleValidateTurn = () => {
    runTurn();
    setPhase("results");
  };

  const handleQuit = () => {
    if (window.confirm("Quitter la partie locale ?")) backToHome();
  };

  return (
    <div className="h-screen flex flex-col bg-[#0f1016] text-slate-200 font-sans overflow-hidden">
      <GameHeader
        title={isResultsPhase ? "Résultats" : "Mode Local"}
        turn={turn}
        treasuryText={`${Math.round(activeTeam.treasury).toLocaleString()} €`}
        onQuit={handleQuit}
        actions={
          !isResultsPhase && (
            <button
              onClick={handleValidateTurn}
              className="flex items-center gap-2 px-8 py-2.5 rounded-xl font-bold text-sm text-white bg-emerald-600 hover:bg-emerald-500 shadow-lg transition-all active:scale-95"
            >
              <CheckCircle className="w-4 h-4" /> Valider le Tour
            </button>
          )
        }
      />

      {!isResultsPhase && (
        <div className="shrink-0 bg-[#0f1016] border-b border-white/5 py-2 px-4 flex justify-center z-10">
          <TeamTabs />
        </div>
      )}

      {/* CORRECTION : lg:overflow-hidden force le non-scroll sur PC */}
      <main className="flex-1 relative overflow-y-auto lg:overflow-hidden p-4 lg:p-6 bg-gradient-to-b from-[#0f1016] to-[#13151f]">
        <div className="w-full h-full mx-auto max-w-7xl flex flex-col">
          {isResultsPhase ? (
            <div className="h-full rounded-3xl overflow-hidden border border-white/5 bg-[#1c1f2e]/50 shadow-2xl">
              <ResultsSection />
            </div>
          ) : (
            // SUR PC : h-full force la carte à prendre toute la hauteur dispo sans dépasser
            <div className="flex-1 min-h-0">
              <TeamCard team={activeTeam} isReadOnly={false} />
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
