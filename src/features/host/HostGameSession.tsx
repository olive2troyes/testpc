import React from "react";
import { TrendingUp, Play, Users, LogOut } from "lucide-react";
import { useGameStore } from "../../store/useGameStore";
import { useMultiplayer } from "../../context/MultiplayerContext";
import { HostTeamCard } from "./components/HostTeamCard"; // Import de la mini carte
import { ResultsSection } from "../game/components/ResultsSection";
import { GameHeader } from "../game/components/GameHeader";

export const HostGameSession = () => {
  const {
    teams,
    turn,
    phase,
    runTurn,
    startNextRound,
    backToHome,
    readyTeams,
  } = useGameStore();
  const { sendMessage } = useMultiplayer();

  const isResultsPhase = phase === "host_results" || phase === "results";

  // Actions
  const handleCalculate = () => {
    runTurn();
    useGameStore.setState({ phase: "host_results" });

    // Sync Clients
    setTimeout(() => {
      const currentStore = useGameStore.getState();
      sendMessage({
        type: "SYNC_RESULTS",
        payload: {
          teams: currentStore.teams,
          history: currentStore.history,
          turn: currentStore.turn,
        },
      });
    }, 50);
  };

  const handleNextTurn = () => {
    startNextRound();
    sendMessage({ type: "START_NEXT_ROUND" });
  };

  const handleQuit = () => {
    if (window.confirm("Fermer la session ?")) backToHome();
  };

  // Compteurs
  const humans = teams.filter((t) => !t.isBot);
  const humansReady = humans.filter((t) => readyTeams.includes(t.id)).length;
  const allReady = humansReady === humans.length;

  return (
    <div className="h-screen flex flex-col bg-[#0f1016] text-slate-200 font-sans overflow-hidden">
      <GameHeader
        title={isResultsPhase ? "Résultats Globaux" : "Supervision"}
        turn={turn}
        treasuryText="ADMIN"
        onQuit={handleQuit}
        actions={
          <button
            onClick={isResultsPhase ? handleNextTurn : handleCalculate}
            className={`flex items-center gap-2 px-8 py-2.5 rounded-xl font-bold text-sm text-white shadow-lg transition-all active:scale-95 ${
              isResultsPhase
                ? "bg-indigo-600 hover:bg-indigo-500"
                : allReady
                ? "bg-emerald-500 hover:bg-emerald-400 animate-pulse" // Vert Clignotant si tout le monde est prêt
                : "bg-emerald-600 hover:bg-emerald-500"
            }`}
          >
            {isResultsPhase ? (
              <Play className="w-4 h-4 fill-current" />
            ) : (
              <TrendingUp className="w-4 h-4" />
            )}
            <span>
              {isResultsPhase
                ? "Mois Suivant"
                : `Calculer (${humansReady}/${humans.length})`}
            </span>
          </button>
        }
      />

      <main className="flex-1 relative overflow-y-auto p-6 bg-gradient-to-b from-[#0f1016] to-[#13151f]">
        <div className="w-full h-full mx-auto max-w-[1920px]">
          {isResultsPhase ? (
            <div className="h-full rounded-3xl overflow-hidden border border-white/5 bg-[#1c1f2e]/50 shadow-2xl">
              <ResultsSection />
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              {/* INDICATEUR D'ÉTAT GLOBAL */}
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Users className="w-5 h-5 text-indigo-400" /> État des équipes
                </h2>
                <div className="text-sm text-slate-400">
                  <span
                    className={
                      allReady
                        ? "text-emerald-400 font-bold"
                        : "text-amber-400 font-bold"
                    }
                  >
                    {humansReady}
                  </span>{" "}
                  / {humans.length} joueurs prêts
                </div>
              </div>

              {/* GRILLE DES MINI CARTES */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-20">
                {teams
                  .filter((t) => t.isActive)
                  .map((team) => (
                    <HostTeamCard
                      key={team.id}
                      team={team}
                      // Si c'est un bot, il est toujours "prêt" visuellement, sinon on check readyTeams
                      hasValidated={team.isBot || readyTeams.includes(team.id)}
                    />
                  ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
