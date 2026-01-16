import React from "react";
import { useGameStore } from "../../store/useGameStore";
import { Card } from "../../components/ui/Card";
import {
  Loader2,
  ShieldCheck,
  ChevronDown,
  Info,
  DollarSign,
  Users,
} from "lucide-react";

export const ClientLobby = () => {
  const { teams, myClientTeamId } = useGameStore();
  const myTeam = teams.find((t) => t.id === myClientTeamId);

  // Si l'équipe n'est pas encore assignée, on affiche un écran d'attente neutre
  if (!myTeam) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-[#0f1016] text-white p-10 text-center">
        <Loader2 className="w-12 h-12 animate-spin text-indigo-500 mb-4" />
        <p className="text-xl font-medium">
          Récupération de votre entreprise...
        </p>
      </div>
    );
  }

  return (
    <div className="h-screen overflow-y-scroll snap-y snap-mandatory bg-[#0f1016] scroll-smooth hide-scrollbar">
      {/* SECTION 1 : CARTE D'IDENTITÉ (L'ID & NOM) */}
      <section className="h-screen snap-start flex flex-col items-center justify-center p-6 relative">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-400 px-4 py-1.5 rounded-full border border-emerald-500/30 mb-4 animate-in fade-in slide-in-from-top duration-700">
            <ShieldCheck className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-widest">
              Connexion Sécurisée
            </span>
          </div>
        </div>

        <Card
          className="w-full max-w-md p-8 border-t-8 shadow-2xl bg-slate-900/80 backdrop-blur-xl border-white/5"
          style={{ borderTopColor: myTeam.color }}
        >
          <div className="flex flex-col items-center text-center">
            <div
              className="w-24 h-24 rounded-3xl flex items-center justify-center mb-6 shadow-2xl rotate-3"
              style={{ backgroundColor: myTeam.color }}
            >
              <span className="text-4xl font-black text-white drop-shadow-md">
                {myTeam.id}
              </span>
            </div>

            <div className="mb-2">
              <span className="text-[10px] text-slate-500 uppercase font-black tracking-[0.3em]">
                ENTREPRISE ATTRIBUÉE
              </span>
              <h2 className="text-4xl font-black text-white mt-2 tracking-tight">
                {myTeam.name}
              </h2>
            </div>
          </div>
        </Card>

        <div className="absolute bottom-10 flex flex-col items-center gap-2 text-slate-500 animate-bounce">
          <span className="text-[10px] font-bold uppercase tracking-widest">
            Infos stratégiques
          </span>
          <ChevronDown className="w-5 h-5" />
        </div>
      </section>

      {/* SECTION 2 : ÉTAT INITIAL / BRIEFING */}
      <section className="h-screen snap-start flex flex-col items-center justify-center p-6 bg-slate-900">
        <div className="w-full max-w-md space-y-4">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-indigo-500/20 rounded-xl">
              <Info className="w-6 h-6 text-indigo-400" />
            </div>
            <h3 className="text-2xl font-bold text-white">Briefing Initial</h3>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#0f1016] p-5 rounded-2xl border border-white/5">
              <DollarSign className="w-5 h-5 text-emerald-400 mb-3" />
              <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                Trésorerie
              </span>
              <span className="text-xl font-mono font-bold text-white">
                {myTeam.treasury.toLocaleString()}€
              </span>
            </div>
            <div className="bg-[#0f1016] p-5 rounded-2xl border border-white/5">
              <Users className="w-5 h-5 text-blue-400 mb-3" />
              <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                Effectifs
              </span>
              <span className="text-xl font-mono font-bold text-white">
                {myTeam.totalSalespeople} pers.
              </span>
            </div>
          </div>

          <div className="mt-10 p-6 bg-emerald-500/5 rounded-2xl border border-emerald-500/10 text-center">
            <Loader2 className="w-6 h-6 animate-spin text-emerald-500 mx-auto mb-3" />
            <p className="text-sm text-emerald-200/70 leading-relaxed">
              Gardez cet écran ouvert. <br />
              <span className="font-bold text-emerald-400">L'Hôte</span> lancera
              la phase de décisions sous peu.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
