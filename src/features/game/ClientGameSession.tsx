import React, { useState, useEffect } from "react";
import { CheckCircle, Hourglass } from "lucide-react";
import { useGameStore } from "../../store/useGameStore";
import { useMultiplayer } from "../../context/MultiplayerContext";

// Imports des composants séparés (votre structure préférée)
import { TeamCard } from "./components/TeamCard";
import { GameHeader } from "./components/GameHeader";
import { ResultsSection } from "./components/ResultsSection";

export const ClientGameSession = () => {
  const { teams, turn, phase, myClientTeamId, backToHome } = useGameStore();
  const { sendDecision } = useMultiplayer();

  const isResultsPhase = phase === "results" || phase === "host_results";
  const myTeam = teams.find((t) => t.id === myClientTeamId) || teams[0];
  const [hasValidated, setHasValidated] = useState(false);

  // Reset de la validation à chaque nouveau tour
  useEffect(() => {
    setHasValidated(false);
  }, [turn]);

  const handleValidate = () => {
    // Envoi via le système multijoueur réparé
    sendDecision(myTeam.id, {
      price: myTeam.price,
      comBudget: myTeam.comBudget,
      newHires: myTeam.newHires,
      purchasedStudies: myTeam.purchasedStudies,
    });
    setHasValidated(true);
  };

  const handleQuit = () => {
    if (window.confirm("Quitter la partie ?")) {
      backToHome();
    }
  };

  if (!myTeam) return <div className="text-white p-4">Chargement...</div>;

  return (
    <div className="h-screen flex flex-col bg-[#0f1016] text-slate-200 font-sans overflow-hidden">
      {/* Header compact */}
      <GameHeader
        title={myTeam.name}
        turn={turn}
        treasuryText={`${Math.round(myTeam.treasury).toLocaleString()} €`}
        onQuit={handleQuit}
        actions={
          !isResultsPhase &&
          !hasValidated && (
            <button
              onClick={handleValidate}
              className="flex items-center gap-2 px-6 py-2 rounded-xl font-black text-xs uppercase tracking-tighter text-white bg-emerald-600 shadow-[0_0_20px_rgba(16,185,129,0.2)] active:scale-95 transition-all"
            >
              <CheckCircle className="w-4 h-4" /> Valider
            </button>
          )
        }
      />

      <main className="flex-1 relative overflow-hidden bg-gradient-to-b from-[#0f1016] to-[#0a0b10]">
        <div className="h-full w-full p-4 flex flex-col">
          {isResultsPhase ? (
            /* --- VUE RÉSULTATS --- */
            <div className="flex-1 overflow-y-auto rounded-3xl border border-white/5 bg-[#1c1f2e]/30 shadow-2xl custom-scrollbar">
              <ResultsSection />
            </div>
          ) : (
            /* --- VUE DÉCISIONS --- */
            <div className="flex-1 min-h-0 flex flex-col">
              {hasValidated ? (
                <div className="flex-1 flex flex-col items-center justify-center bg-slate-900/20 rounded-3xl border border-dashed border-white/10 m-2 animate-in fade-in zoom-in">
                  <div className="bg-emerald-500/10 p-8 rounded-full mb-6 relative">
                    <Hourglass className="w-12 h-12 text-emerald-400 animate-spin-slow" />
                    <div className="absolute inset-0 bg-emerald-500/20 blur-2xl rounded-full"></div>
                  </div>
                  <h2 className="text-2xl font-black text-white mb-2 uppercase tracking-tighter">
                    Données transmises
                  </h2>
                  <p className="text-slate-500 text-sm font-medium">
                    Attente de la fin du tour...
                  </p>
                </div>
              ) : (
                <div className="flex-1 overflow-y-auto pr-1 custom-scrollbar">
                  {/* Le composant détaillé que vous aimez */}
                  <TeamCard team={myTeam} isReadOnly={false} />
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Barre de statut basse */}
      {!isResultsPhase && (
        <div className="p-3 bg-black/40 border-t border-white/5 flex justify-center pb-6 safe-bottom">
          <div className="flex items-center gap-4 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">
            <span
              className={
                hasValidated
                  ? "text-emerald-500"
                  : "text-amber-500 animate-pulse"
              }
            >
              ● {hasValidated ? "Prêt" : "En cours de saisie"}
            </span>
            <span className="opacity-30">|</span>
            <span>
              Room:{" "}
              {window.location.search.split("room=")[1]?.substring(0, 4) ||
                "---"}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
