import React from "react";
import { useGameStore } from "../../../store/useGameStore";
import { Card } from "../../../components/ui/Card";
import { Badge } from "../../../components/ui/Badge";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import {
  ArrowDown,
  ArrowUp,
  DollarSign,
  Wallet,
  Star,
  ShoppingCart,
  AlertTriangle,
} from "lucide-react";

// Sous-composant pour les mini-camemberts
const MiniPie = ({ value, total, color, label, rank, teamName }: any) => {
  const safeValue = Math.max(0, value);
  const safeTotal = Math.max(safeValue, total);
  const rest = safeTotal - safeValue;
  const data = [
    { name: teamName, value: safeValue },
    { name: "Reste", value: rest },
  ];
  const percent = safeTotal > 0 ? Math.round((safeValue / safeTotal) * 100) : 0;
  const rankColor = rank === 1 ? "text-amber-400" : "text-slate-500";

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="h-16 w-16 relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={18}
              outerRadius={30}
              startAngle={90}
              endAngle={-270}
              dataKey="value"
              stroke="none"
            >
              <Cell fill={color} />
              <Cell fill="#334155" />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white">
          {percent}%
        </div>
      </div>
      <div className="flex items-center gap-1 mt-1">
        <span className="text-[10px] text-slate-400 uppercase tracking-wide">
          {label}
        </span>
        <span className={`text-[10px] font-bold ${rankColor}`}>#{rank}</span>
      </div>
    </div>
  );
};

export const FinancialReport = () => {
  const { teams, config, activeTeamId, myClientTeamId, gameMode } =
    useGameStore();

  // LOGIQUE DE SÉLECTION D'ÉQUIPE
  // En ligne (Client) -> Mon équipe
  // Sinon (Local/Host) -> L'équipe active sélectionnée
  const targetId =
    gameMode === "online" && myClientTeamId ? myClientTeamId : activeTeamId;
  const currentTeam = teams.find((t) => t.id === targetId) || teams[0];

  if (!currentTeam) return null;

  // Calcul des Rangs
  const getRank = (key: keyof typeof currentTeam.stats) =>
    [...teams]
      .sort((a, b) => b.stats[key] - a.stats[key])
      .findIndex((t) => t.id === currentTeam.id) + 1;

  const rankWealth =
    [...teams]
      .sort((a, b) => b.treasury - a.treasury)
      .findIndex((t) => t.id === currentTeam.id) + 1;

  const rankPDM = getRank("marketShare");
  const rankCA = getRank("ca");
  const rankResult = getRank("result");

  const totalMarketShare = 100;
  const totalCA = teams.reduce((sum, t) => sum + t.stats.ca, 0);
  const totalProfit = teams.reduce(
    (sum, t) => sum + Math.max(0, t.stats.result),
    0
  );

  const s = currentTeam.stats;
  const isPositive = s.result >= 0;
  const fmt = (n: number) => Math.round(n).toLocaleString() + " €";

  return (
    <Card
      className="h-full flex flex-col border-white/10 overflow-hidden bg-[#161822]"
      style={{ borderColor: `${currentTeam.color}30` }}
    >
      {/* EN-TÊTE */}
      <div className="bg-slate-900/50 -m-5 mb-0 p-5 border-b border-white/5">
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-xl font-bold text-white tracking-tight">
                {currentTeam.name}
              </h2>
              <Badge
                variant={rankWealth === 1 ? "warning" : "neutral"}
                className="ml-2"
              >
                Rang #{rankWealth}
              </Badge>
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-400">
              <div className="flex items-center gap-1 text-amber-400">
                <Star className="w-3 h-3 fill-current" />
                <span className="text-white font-bold">
                  {Math.round(currentTeam.notoriety)}
                </span>{" "}
                Notoriété
              </div>
            </div>
          </div>

          <div className="text-right">
            <div className="text-[10px] uppercase text-slate-500 font-bold mb-0.5">
              Trésorerie
            </div>
            <div className="text-xl font-mono font-bold text-emerald-400 flex items-center justify-end gap-2">
              <Wallet className="w-4 h-4 text-slate-500" />
              {fmt(currentTeam.treasury)}
            </div>
          </div>
        </div>
      </div>

      {/* KPI PIES */}
      <div className="grid grid-cols-3 gap-2 py-4 border-b border-white/5 bg-slate-800/20 shrink-0">
        <MiniPie
          value={s.marketShare}
          total={totalMarketShare}
          color={currentTeam.color}
          label="PDM"
          rank={rankPDM}
          teamName={currentTeam.name}
        />
        <MiniPie
          value={s.ca}
          total={totalCA}
          color="#10b981"
          label="CA"
          rank={rankCA}
          teamName={currentTeam.name}
        />
        <MiniPie
          value={s.result}
          total={totalProfit}
          color="#f59e0b"
          label="Profit"
          rank={rankResult}
          teamName={currentTeam.name}
        />
      </div>

      {/* DÉTAILS SCROLLABLES */}
      <div className="flex-1 overflow-y-auto mt-4 pr-2 custom-scrollbar">
        {/* VOLUMES DE VENTE */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-emerald-900/10 border border-emerald-500/20 p-2 rounded-lg flex flex-col items-center justify-center">
            <div className="flex items-center gap-1 text-emerald-400 text-[10px] uppercase font-bold mb-1">
              <ShoppingCart className="w-3 h-3" /> Ventes OK
            </div>
            <span className="text-xl font-mono font-bold text-white">
              {s.sales}
            </span>
            <span className="text-[10px] text-slate-500">unités vendues</span>
          </div>

          <div
            className={`border p-2 rounded-lg flex flex-col items-center justify-center ${
              s.lostSales > 0
                ? "bg-rose-900/10 border-rose-500/20"
                : "bg-slate-800/30 border-white/5"
            }`}
          >
            <div
              className={`flex items-center gap-1 text-[10px] uppercase font-bold mb-1 ${
                s.lostSales > 0 ? "text-rose-400" : "text-slate-500"
              }`}
            >
              <AlertTriangle className="w-3 h-3" /> Manquées
            </div>
            <span
              className={`text-xl font-mono font-bold ${
                s.lostSales > 0 ? "text-rose-400" : "text-slate-500"
              }`}
            >
              {s.lostSales}
            </span>
            <span className="text-[10px] text-slate-500">clients perdus</span>
          </div>
        </div>

        {/* LISTE FINANCIÈRE */}
        <div className="text-xs font-bold text-slate-500 uppercase mb-2">
          Détails Financiers
        </div>
        <div className="flex justify-between items-center text-sm mb-2">
          <div className="flex items-center gap-2 text-white">
            <DollarSign className="w-4 h-4 text-emerald-500" /> Chiffre
            d'Affaires
          </div>
          <span className="font-mono font-bold text-white">{fmt(s.ca)}</span>
        </div>

        <div className="space-y-2 text-xs text-slate-400 border-l-2 border-slate-700 pl-3 ml-1 mb-4">
          <div className="flex justify-between">
            <span>Production</span>
            <span className="font-mono text-rose-300">
              -{fmt(s.productionCosts)}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Masse Salariale</span>
            <span className="font-mono text-rose-300">
              -{fmt(s.payrollCosts)}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Marketing</span>
            <span className="font-mono text-rose-300">
              -{fmt(s.marketingCosts)}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Charges Fixes</span>
            <span className="font-mono text-rose-300">
              -{fmt(config.fixedCost)}
            </span>
          </div>
          <div className="flex justify-between pt-1 border-t border-white/5 text-slate-500">
            <span>Impôts (IS)</span>
            <span className="font-mono">-{fmt(s.taxes)}</span>
          </div>
        </div>
      </div>

      {/* RÉSULTAT NET */}
      <div
        className={`mt-auto pt-4 border-t border-dashed ${
          isPositive ? "border-emerald-500/30" : "border-rose-500/30"
        }`}
      >
        <div className="flex justify-between items-end">
          <span className="text-xs font-bold text-slate-400 uppercase">
            Résultat Net
          </span>
          <div
            className={`text-2xl font-mono font-bold flex items-center gap-2 ${
              isPositive ? "text-emerald-400" : "text-rose-400"
            }`}
          >
            {isPositive ? (
              <ArrowUp className="w-5 h-5" />
            ) : (
              <ArrowDown className="w-5 h-5" />
            )}
            {isPositive ? "+" : ""}
            {fmt(s.result)}
          </div>
        </div>
      </div>
    </Card>
  );
};
