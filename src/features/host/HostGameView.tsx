import React from "react";
import { useGameStore } from "../../store/useGameStore";
import { useMultiplayer } from "../../context/MultiplayerContext";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import {
  Users,
  Bot,
  TrendingUp,
  DollarSign,
  Megaphone,
  UserPlus,
  CheckCircle,
  Clock,
} from "lucide-react";

export const HostGameView = () => {
  const { teams, turn, runTurn, players, readyTeams } = useGameStore();
  const { sendMessage } = useMultiplayer();

  const activeTeams = teams.filter((t) => t.isActive);

  // --- LA FONCTION CRITIQUE ---
  const handleRunTurn = () => {
    // 1. Lancer les calculs mathématiques (Mise à jour du Store)
    runTurn();

    // 2. Basculer l'écran de l'Hôte vers le Tableau Récapitulatif
    useGameStore.setState({ phase: "host_results" });

    // 3. Envoyer les nouveaux résultats aux Clients
    // On attend un tout petit peu pour être sûr que le store est à jour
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

  return (
    <div className="h-full flex flex-col p-6 animate-in fade-in bg-[#0f1016]">
      {/* Header Hôte */}
      <div className="flex items-center justify-between mb-6 bg-slate-900/80 p-4 rounded-xl border border-white/10 backdrop-blur-md sticky top-0 z-10 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <Users className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Supervision Hôte</h1>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">
              Mois #{turn}
            </p>
          </div>
        </div>

        <button
          onClick={handleRunTurn}
          className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg shadow-emerald-900/20 transition-all active:scale-95"
        >
          <TrendingUp className="w-5 h-5" />
          Calculer le Tour
        </button>
      </div>

      {/* Grille des Équipes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 overflow-y-auto pb-20 custom-scrollbar">
        {activeTeams.map((team) => {
          const player = players.find((p) => p.teamId === team.id);
          const isHuman = !!player;
          const hasValidated = readyTeams.includes(team.id);

          // GESTION DES COULEURS DE LISERÉ
          let borderColor = team.color;
          if (isHuman) {
            // VERT si validé, ROUGE si en attente
            borderColor = hasValidated ? "#10b981" : "#e11d48";
          } else {
            // BLEU pour les bots
            borderColor = "#6366f1";
          }

          return (
            <Card
              key={team.id}
              className="flex flex-col relative overflow-hidden group border-t-4 transition-colors duration-500"
              style={{ borderTopColor: borderColor }}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-lg text-white flex items-center gap-2">
                    {team.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    {isHuman ? (
                      <Badge
                        variant="neutral"
                        className="bg-slate-800 text-slate-300 border-slate-700"
                      >
                        {player.name}
                      </Badge>
                    ) : (
                      <Badge
                        variant="neutral"
                        className="bg-indigo-500/10 text-indigo-400 border-indigo-500/20"
                      >
                        <Bot className="w-3 h-3 mr-1" /> IA
                      </Badge>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] text-slate-500 uppercase font-bold">
                    Trésorerie
                  </div>
                  <div className="font-mono text-white font-bold">
                    {Math.round(team.treasury).toLocaleString()} €
                  </div>
                </div>
              </div>

              <div className="bg-slate-900/50 rounded-xl p-3 border border-white/5 space-y-2 mb-4">
                <div className="flex justify-between text-sm items-center">
                  <span className="text-slate-400 flex items-center gap-2">
                    <DollarSign className="w-3 h-3" /> Prix
                  </span>
                  <span className="text-white font-mono font-bold">
                    {team.price} €
                  </span>
                </div>
                <div className="flex justify-between text-sm items-center">
                  <span className="text-slate-400 flex items-center gap-2">
                    <Megaphone className="w-3 h-3" /> Pub
                  </span>
                  <span className="text-white font-mono font-bold">
                    {team.comBudget.toLocaleString()} €
                  </span>
                </div>
                <div className="flex justify-between text-sm items-center">
                  <span className="text-slate-400 flex items-center gap-2">
                    <UserPlus className="w-3 h-3" /> Recrut.
                  </span>
                  <span
                    className={`font-mono font-bold ${
                      team.newHires > 0
                        ? "text-emerald-400"
                        : team.newHires < 0
                        ? "text-rose-400"
                        : "text-slate-500"
                    }`}
                  >
                    {team.newHires > 0 ? "+" : ""}
                    {team.newHires}
                  </span>
                </div>
              </div>

              <div className="mt-auto flex items-center justify-center pt-2 border-t border-white/5">
                {isHuman ? (
                  hasValidated ? (
                    <div className="flex items-center gap-2 text-xs text-emerald-400 font-bold uppercase animate-in fade-in">
                      <CheckCircle className="w-4 h-4" /> Validé
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-xs text-rose-400 font-bold uppercase animate-pulse">
                      <Clock className="w-4 h-4" /> En réflexion...
                    </div>
                  )
                ) : (
                  <div className="flex items-center gap-2 text-xs text-indigo-400 font-bold uppercase">
                    <CheckCircle className="w-3 h-3" /> Prêt (Auto)
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
