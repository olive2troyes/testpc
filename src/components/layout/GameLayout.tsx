import React from "react";
import { LayoutDashboard } from "lucide-react";
// Assurez-vous d'avoir ce fichier dans src/components/ui/
import { TeamTabs } from "../ui/TeamTabs";

interface GameLayoutProps {
  children: React.ReactNode;
}

export const GameLayout = ({ children }: GameLayoutProps) => {
  return (
    <div className="h-full flex flex-col max-w-[1920px] mx-auto w-full bg-[#0f1016]">
      {/* HEADER */}
      <header className="relative h-16 shrink-0 flex items-center px-4 md:px-6 border-b border-white/10 bg-[#0f1016] z-20">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-lg shadow-lg shadow-indigo-500/20">
            <LayoutDashboard className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent hidden sm:block">
            BizzSim
          </h1>
        </div>

        {/* ONGLETS : RESTAURÉS POUR LE DESIGN PC */}
        {/* Centrés, visibles sur PC, cachés sur mobile si besoin d'espace */}
        <div className="absolute left-1/2 -translate-x-1/2 hidden md:block">
          <TeamTabs />
        </div>

        <div className="ml-auto"></div>
      </header>

      {/* CONTENU PRINCIPAL */}
      <main className="flex-1 relative overflow-y-auto md:overflow-hidden">
        {children}
      </main>
    </div>
  );
};
