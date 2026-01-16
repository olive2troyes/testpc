import React from "react";
import { useGameStore } from "../../../store/useGameStore";
import { Card } from "../../../components/ui/Card";
import { User, Bot, Play, Users, CircleOff } from "lucide-react";

export const GameSetup = () => {
  const { teams, toggleTeamStatus, startGame } = useGameStore();

  const humanCount = teams.filter((t) => t.isActive && !t.isBot).length;
  const botCount = teams.filter((t) => t.isActive && t.isBot).length;

  return (
    <div className="h-full flex flex-col items-center justify-center animate-in fade-in zoom-in duration-500 overflow-y-auto">
      <div className="text-center mb-6 shrink-0 pt-4">
        <h1 className="text-4xl font-bold text-white mb-2">
          Configuration de la Partie
        </h1>
        <p className="text-slate-400">
          Cliquez sur une carte pour changer son rôle :
        </p>
        <div className="flex gap-4 justify-center mt-2 text-xs font-bold uppercase tracking-widest text-slate-500">
          <span>Humain</span> ➔ <span>Bot</span> ➔ <span>Inactif</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8 w-full max-w-5xl px-4">
        {teams.map((team) => {
          // Définition de l'état visuel
          let statusLabel = "Inactif";
          let statusColor = "text-slate-600";
          let bgColor = "bg-slate-900/20";
          let borderColor = "border-slate-800";
          let icon = <CircleOff className="w-8 h-8 text-slate-700" />;

          if (team.isActive) {
            if (team.isBot) {
              statusLabel = "Robot (IA)";
              statusColor = "text-amber-400";
              bgColor = "bg-slate-800/80";
              borderColor = "border-amber-500/50";
              icon = <Bot className="w-8 h-8 text-amber-400" />;
            } else {
              statusLabel = "Joueur Humain";
              statusColor = "text-emerald-400";
              bgColor = "bg-slate-800";
              borderColor = "border-emerald-500";
              icon = <User className="w-8 h-8 text-emerald-400" />;
            }
          }

          return (
            <button
              key={team.id}
              onClick={() => toggleTeamStatus(team.id)}
              className={`
                        relative flex items-center gap-4 p-4 rounded-xl border-2 transition-all duration-200 text-left
                        ${bgColor} ${borderColor} hover:scale-[1.02] active:scale-[0.98]
                        ${
                          !team.isActive
                            ? "border-dashed opacity-60 hover:opacity-100"
                            : "shadow-lg"
                        }
                    `}
            >
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center shadow-inner bg-slate-900"
                style={{
                  boxShadow: team.isActive
                    ? `0 0 15px ${team.color}20`
                    : "none",
                }}
              >
                {icon}
              </div>
              <div>
                <h3
                  className={`font-bold text-lg ${
                    team.isActive ? "text-white" : "text-slate-500"
                  }`}
                >
                  {team.name}
                </h3>
                <span
                  className={`text-xs uppercase font-bold tracking-wider ${statusColor}`}
                >
                  {statusLabel}
                </span>
              </div>

              {/* Indicateur de couleur discret */}
              <div
                className="absolute top-3 right-3 w-3 h-3 rounded-full"
                style={{ backgroundColor: team.color }}
              />
            </button>
          );
        })}
      </div>

      <div className="flex flex-col items-center gap-4 shrink-0 pb-6">
        <div className="flex items-center gap-2 text-slate-300 bg-slate-800 px-4 py-2 rounded-full border border-white/10">
          <Users className="w-4 h-4" />
          <span className="font-bold">{humanCount}</span> Humain(s)
          <span className="text-slate-500">|</span>
          <Bot className="w-4 h-4" />
          <span className="font-bold">{botCount}</span> Bot(s)
        </div>

        <button
          onClick={startGame}
          disabled={humanCount === 0}
          className="
            flex items-center gap-3 bg-emerald-600 text-white px-10 py-4 rounded-2xl font-bold text-xl 
            shadow-lg shadow-emerald-900/20 hover:bg-emerald-500 hover:scale-105 active:scale-95
            transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-slate-700
          "
        >
          <Play className="w-6 h-6 fill-current" />
          Lancer la Partie
        </button>
        {humanCount === 0 && (
          <span className="text-rose-400 text-xs animate-pulse">
            Sélectionnez au moins un humain !
          </span>
        )}
      </div>
    </div>
  );
};
