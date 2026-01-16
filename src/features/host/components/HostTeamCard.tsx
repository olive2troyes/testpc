import React from "react";
import { Team } from "../../../core/types";
import { Bot, CheckCircle, Clock, Wallet, TrendingUp } from "lucide-react";
import { Card } from "../../../components/ui/Card";

interface HostTeamCardProps {
  team: Team;
  hasValidated: boolean;
}

export const HostTeamCard = ({ team, hasValidated }: HostTeamCardProps) => {
  return (
    <Card
      className="flex flex-col overflow-hidden bg-[#1e293b] border-white/5 shadow-lg transition-all hover:border-white/10"
      style={{ borderTop: `4px solid ${team.color}` }}
    >
      {/* HEADER : NOM & TRÉSO */}
      <div className="p-4 flex justify-between items-start">
        <div>
          <h3 className="font-bold text-white text-lg leading-tight">
            {team.name}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-white/5">
              RANG #{1}{" "}
              {/* Tu pourras connecter le vrai rang plus tard si tu veux */}
            </span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-[10px] uppercase text-slate-500 font-bold">
            Trésorerie
          </div>
          <div
            className={`font-mono font-bold ${
              team.treasury < 0 ? "text-rose-400" : "text-emerald-400"
            }`}
          >
            {Math.round(team.treasury).toLocaleString()} €
          </div>
        </div>
      </div>

      {/* KPI RAPIDES */}
      <div className="px-4 py-2 flex items-center gap-4 text-xs text-slate-400 border-t border-white/5 bg-black/10">
        <div className="flex items-center gap-1">
          <TrendingUp className="w-3 h-3 text-indigo-400" />
          <span>
            CA:{" "}
            <span className="text-white font-mono">
              {Math.round(team.stats.ca).toLocaleString()}
            </span>
          </span>
        </div>
      </div>

      {/* FOOTER : STATUT (Le plus important) */}
      <div className="mt-auto p-3 flex justify-center border-t border-white/5 bg-slate-900/50">
        {team.isBot ? (
          // CAS BOT : BLEU
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-wider">
            <Bot className="w-4 h-4" /> IA Active
          </div>
        ) : hasValidated ? (
          // CAS HUMAIN VALIDÉ : VERT
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider animate-pulse">
            <CheckCircle className="w-4 h-4" /> Prêt
          </div>
        ) : (
          // CAS HUMAIN EN REFLEXION : ROUGE/ORANGE
          <div className="flex items-center gap-2 text-amber-500 text-xs font-bold uppercase tracking-wider">
            <Clock className="w-4 h-4" /> En réflexion...
          </div>
        )}
      </div>
    </Card>
  );
};
