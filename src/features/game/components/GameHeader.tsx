import React from "react";
import { BarChart3, LogOut } from "lucide-react";

interface GameHeaderProps {
  title: string;
  turn: number;
  treasuryText?: string; // Optionnel (pour l'hôte ça peut être vide)
  onQuit: () => void;
  actions: React.ReactNode; // Les boutons spécifiques (Valider ou Calculer)
}

export const GameHeader = ({
  title,
  turn,
  treasuryText,
  onQuit,
  actions,
}: GameHeaderProps) => {
  return (
    <header className="bg-[#1c1f2e]/90 backdrop-blur-md border-b border-white/5 flex-none z-40 h-16 shadow-lg">
      <div className="h-full px-4 lg:px-6 flex justify-between items-center max-w-[1920px] mx-auto w-full">
        {/* GAUCHE : Logo & Titre */}
        <div className="flex items-center gap-3 w-1/3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
            <BarChart3 className="text-white w-5 h-5" />
          </div>
          <div className="leading-tight hidden sm:block">
            <span className="text-lg font-bold text-white block">BizSim</span>
            <span className="text-[10px] text-indigo-300 font-bold uppercase tracking-wider">
              {title}
            </span>
          </div>
        </div>

        {/* CENTRE : Boutons d'action (injectés depuis le parent) */}
        <div className="flex-1 flex justify-center">{actions}</div>

        {/* DROITE : Infos & Quitter */}
        <div className="text-right w-1/3 flex justify-end items-center gap-3">
          <div className="hidden sm:block text-right mr-2">
            <div className="text-[10px] text-slate-500 uppercase font-bold">
              Trésorerie
            </div>
            <div className="text-sm font-mono font-bold text-white">
              {treasuryText || "---"}
            </div>
          </div>

          <div className="bg-white/5 px-3 py-1 rounded-lg border border-white/5 text-right hidden sm:block mr-2">
            <span className="text-[10px] text-slate-400 uppercase font-bold block">
              Mois
            </span>
            <span className="text-sm font-mono font-bold text-white">
              #{turn}
            </span>
          </div>

          <button
            onClick={onQuit}
            className="p-2 bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
