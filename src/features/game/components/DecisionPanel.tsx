import React from "react";
// Import correct vers src/store/useGameStore
import { useGameStore } from "../../../store/useGameStore";
import { Card } from "../../../components/ui/Card";
import {
  DollarSign,
  Megaphone,
  Users,
  BookOpen,
  Calculator,
  TrendingDown,
  TrendingUp,
  Lock,
} from "lucide-react";

export const DecisionPanel = () => {
  const {
    activeTeamId,
    teams,
    config,
    setPrice,
    setMarketing,
    setHiring,
    toggleStudy,
  } = useGameStore();

  const team = teams.find((t) => t.id === activeTeamId);

  if (!team) return <div className="text-white p-6">Équipe introuvable</div>;

  // Calculs dynamiques basés sur la config (désormais disponible via TypeScript)
  const payrollEst =
    (team.totalSalespeople + team.newHires) * config.salaryPerPerson;
  const marketingEst = team.comBudget;
  const studiesEst = team.purchasedStudies.length * 3000;
  const recruitmentCost =
    team.newHires > 0 ? team.newHires * config.recruitmentCost : 0;
  const fixedCosts = config.fixedCost;

  const totalExpensesEst =
    payrollEst + marketingEst + studiesEst + recruitmentCost + fixedCosts;
  const projectedTreasury = team.treasury - totalExpensesEst;

  return (
    <div className="h-auto md:h-full flex flex-col md:grid md:grid-cols-12 md:grid-rows-1 gap-4 p-4 md:p-6 md:overflow-hidden">
      {/* GAUCHE (Inputs) */}
      <div className="md:col-span-8 lg:col-span-9 flex flex-col gap-4 md:overflow-y-auto custom-scrollbar pr-0 md:pr-2">
        {/* Header */}
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <span
              className="w-4 h-8 rounded-full"
              style={{ backgroundColor: team.color }}
            />
            {team.name}
          </h2>
          <div className="text-right">
            <div className="text-xs text-slate-400 uppercase font-bold">
              Tréso. Actuelle
            </div>
            <div
              className={`text-2xl font-mono font-bold ${
                team.treasury < 0 ? "text-rose-500" : "text-emerald-400"
              }`}
            >
              {Math.round(team.treasury).toLocaleString()} €
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* PRIX */}
          <Card className="p-5 bg-slate-800/50 border-indigo-500/30">
            <div className="flex items-center gap-2 mb-4 text-indigo-400">
              <DollarSign className="w-5 h-5" />
              <span className="font-bold uppercase text-sm">Prix Vente</span>
            </div>
            <div className="relative">
              <input
                type="number"
                value={team.price}
                onChange={(e) =>
                  setPrice(team.id, parseFloat(e.target.value) || 0)
                }
                className="w-full bg-slate-900 border border-white/10 rounded-xl py-3 px-4 text-2xl font-mono text-white focus:border-indigo-500 outline-none"
              />
              <span className="absolute right-4 top-4 text-slate-500 font-bold">
                €
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-2">
              Ref: {config.priceRef} €
            </p>
          </Card>

          {/* PUB */}
          <Card className="p-5 bg-slate-800/50 border-purple-500/30">
            <div className="flex items-center gap-2 mb-4 text-purple-400">
              <Megaphone className="w-5 h-5" />
              <span className="font-bold uppercase text-sm">Budget Pub</span>
            </div>
            <div className="relative">
              <input
                type="number"
                value={team.comBudget}
                onChange={(e) =>
                  setMarketing(team.id, parseFloat(e.target.value) || 0)
                }
                className="w-full bg-slate-900 border border-white/10 rounded-xl py-3 px-4 text-2xl font-mono text-white focus:border-purple-500 outline-none"
              />
              <span className="absolute right-4 top-4 text-slate-500 font-bold">
                €
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-2">Impacte la notoriété</p>
          </Card>

          {/* RH */}
          <Card className="p-5 bg-slate-800/50 border-emerald-500/30">
            <div className="flex items-center gap-2 mb-4 text-emerald-400">
              <Users className="w-5 h-5" />
              <span className="font-bold uppercase text-sm">Recrutement</span>
            </div>
            <div className="flex items-center gap-4 bg-slate-900 rounded-xl p-2 border border-white/10">
              <button
                onClick={() => setHiring(team.id, team.newHires - 1)}
                className="w-10 h-10 flex items-center justify-center bg-slate-800 text-white rounded-lg font-bold text-xl"
              >
                -
              </button>
              <div className="flex-1 text-center font-mono text-2xl font-bold text-white">
                {team.newHires > 0 ? `+${team.newHires}` : team.newHires}
              </div>
              <button
                onClick={() => setHiring(team.id, team.newHires + 1)}
                className="w-10 h-10 flex items-center justify-center bg-slate-800 text-white rounded-lg font-bold text-xl"
              >
                +
              </button>
            </div>
            <div className="flex justify-between mt-3 text-xs">
              <span className="text-slate-500">
                Staff: {team.totalSalespeople}
              </span>
              <span className="text-emerald-400">
                Total: {team.totalSalespeople + team.newHires}
              </span>
            </div>
          </Card>
        </div>

        {/* ÉTUDES */}
        <div className="mt-2">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
            <BookOpen className="w-4 h-4" /> Études (3k€)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              {
                id: "market_share",
                label: "Parts de Marché",
                icon: TrendingUp,
              },
              {
                id: "price_trend",
                label: "Prix Concurrents",
                icon: DollarSign,
              },
              {
                id: "net_result",
                label: "Résultats Financiers",
                icon: Calculator,
              },
            ].map((study) => {
              const isBought = team.purchasedStudies.includes(study.id);
              return (
                <button
                  key={study.id}
                  onClick={() => toggleStudy(team.id, study.id, 3000)}
                  className={`flex items-center gap-3 p-4 rounded-xl border transition-all text-left ${
                    isBought
                      ? "bg-indigo-600 border-indigo-500 text-white"
                      : "bg-slate-800/40 border-white/5 text-slate-400"
                  }`}
                >
                  <div
                    className={`p-2 rounded-lg ${
                      isBought ? "bg-white/20" : "bg-black/20"
                    }`}
                  >
                    <study.icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-xs">{study.label}</div>
                  </div>
                  {isBought && <Lock className="w-3 h-3 opacity-50" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* DROITE (Budget) */}
      <div className="md:col-span-4 lg:col-span-3">
        <Card className="h-auto md:h-full bg-slate-900 border-l-4 border-l-indigo-500 p-6 flex flex-col gap-4 static md:sticky md:top-0">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-white/10 pb-4 mb-2 flex items-center gap-2">
            <Calculator className="w-4 h-4 text-indigo-400" /> Budget Estimé
          </h3>

          <div className="space-y-3 text-sm flex-1">
            <div className="flex justify-between">
              <span className="text-slate-400">Salaires</span>
              <span className="text-white font-mono">
                {payrollEst.toLocaleString()} €
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Pub</span>
              <span className="text-white font-mono">
                {marketingEst.toLocaleString()} €
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Recrut.</span>
              <span className="text-white font-mono">
                {recruitmentCost.toLocaleString()} €
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Études</span>
              <span className="text-white font-mono">
                {studiesEst.toLocaleString()} €
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-white/5 opacity-70">
              <span className="text-slate-500">Fixes</span>
              <span className="text-slate-400 font-mono">
                {fixedCosts.toLocaleString()} €
              </span>
            </div>
          </div>

          <div className="bg-black/20 p-4 rounded-xl mt-4 md:mt-auto">
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs font-bold text-rose-400 uppercase">
                Dépenses
              </span>
              <span className="text-rose-400 font-mono font-bold">
                -{totalExpensesEst.toLocaleString()} €
              </span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-white/10">
              <span className="text-xs font-bold text-slate-300 uppercase">
                Fin Mois
              </span>
              <span
                className={`font-mono font-bold text-lg ${
                  projectedTreasury < 0 ? "text-rose-500" : "text-white"
                }`}
              >
                {projectedTreasury.toLocaleString()} €
              </span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
