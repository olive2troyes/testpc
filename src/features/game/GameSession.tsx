import { useGameStore } from "../../store/useGameStore";
import { useMultiplayer } from "../../context/MultiplayerContext";
import { Card } from "../../components/ui/Card"; // Assurez-vous que ce composant existe ou remplacez par div
import {
  CheckCircle2,
  Clock,
  Users,
  ArrowRight,
  Loader2,
  Radio,
} from "lucide-react";

export const GameSession = () => {
  const { teams, readyTeams, runTurn, turn } = useGameStore();
  // On récupère le signal de test ici aussi
  const { nextPhase, testSignal } = useMultiplayer();

  const humanTeams = teams.filter((t) => t.isActive && !t.isBot);
  const allReady = humanTeams.every((t) => readyTeams.includes(t.id));

  const handleProcessTurn = () => {
    runTurn();
    nextPhase("results");
  };

  return (
    <div className="h-screen w-screen bg-[#0f1016] text-white p-8 flex flex-col overflow-hidden font-sans">
      {/* HEADER */}
      <div className="flex justify-between items-end mb-10 shrink-0">
        <div>
          <h1 className="text-4xl font-black uppercase italic tracking-tighter">
            Moniteur de Jeu
          </h1>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-xs mt-1">
            Tour actuel : {turn} — En attente des décisions
          </p>
        </div>

        <div className="bg-slate-900 border border-white/5 p-4 rounded-2xl flex gap-8">
          <div className="text-center">
            <div className="text-2xl font-black text-indigo-400">
              {readyTeams.length}
            </div>
            <div className="text-[10px] text-slate-500 font-bold uppercase">
              Validés
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-black text-slate-300">
              {humanTeams.length}
            </div>
            <div className="text-[10px] text-slate-500 font-bold uppercase">
              Joueurs
            </div>
          </div>
        </div>
      </div>

      {/* GRILLE EQUIPES */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 overflow-y-auto pb-20">
        {teams
          .filter((t) => t.isActive)
          .map((team) => {
            const isReady = readyTeams.includes(team.id);
            const isBot = team.isBot;

            return (
              <div
                key={team.id}
                className={`p-6 border-2 transition-all duration-500 rounded-2xl relative overflow-hidden ${
                  isReady || isBot
                    ? "border-emerald-500/40 bg-emerald-500/5"
                    : "border-white/5 bg-slate-900/40"
                }`}
              >
                <div className="flex justify-between items-start mb-6 relative z-10">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg"
                    style={{ backgroundColor: team.color }}
                  >
                    <Users className="text-white w-6 h-6" />
                  </div>
                  {isBot ? (
                    <span className="bg-indigo-500/20 text-indigo-400 px-3 py-1 rounded-full text-[10px] font-black uppercase">
                      IA
                    </span>
                  ) : isReady ? (
                    <div className="flex items-center gap-1 text-emerald-400 font-black text-[10px] uppercase animate-in zoom-in">
                      <CheckCircle2 className="w-4 h-4" /> Validé
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 text-amber-500 font-black text-[10px] uppercase">
                      <Loader2 className="w-4 h-4 animate-spin" /> En attente
                    </div>
                  )}
                </div>

                <h3 className="text-lg font-black uppercase tracking-tight relative z-10">
                  {team.name}
                </h3>
                <div className="mt-4 pt-4 border-t border-white/5 space-y-2 relative z-10">
                  <div className="flex justify-between text-[10px] font-bold">
                    <span className="text-slate-500 uppercase">Trésorerie</span>
                    <span>{team.treasury.toLocaleString()} €</span>
                  </div>
                </div>
              </div>
            );
          })}
      </div>

      {/* FOOTER ACTIONS */}
      <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end pointer-events-none">
        {/* --- ZONE DE TEST RESEAU (AJOUTÉE ICI) --- */}
        <div
          className={`pointer-events-auto p-4 rounded-xl border flex items-center gap-3 transition-all ${
            testSignal
              ? "bg-emerald-500 text-white border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.5)] scale-105"
              : "bg-slate-900 border-white/5 text-slate-500"
          }`}
        >
          <Radio className={`w-6 h-6 ${testSignal ? "animate-ping" : ""}`} />
          <div>
            <div className="text-[10px] font-black uppercase tracking-widest">
              Test Réseau
            </div>
            <div className="text-xs font-mono">
              {testSignal || "En attente de signal..."}
            </div>
          </div>
        </div>

        {/* BOUTON CALCULER */}
        <button
          onClick={handleProcessTurn}
          disabled={!allReady}
          className={`pointer-events-auto group px-8 py-4 rounded-2xl font-black uppercase tracking-widest flex items-center gap-3 transition-all ${
            allReady
              ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-xl hover:scale-105 active:scale-95"
              : "bg-slate-800 text-slate-500 cursor-not-allowed"
          }`}
        >
          {allReady ? "Calculer les résultats" : "En attente des joueurs..."}
          <ArrowRight
            className={`w-5 h-5 ${
              allReady ? "group-hover:translate-x-1 transition-transform" : ""
            }`}
          />
        </button>
      </div>
    </div>
  );
};
