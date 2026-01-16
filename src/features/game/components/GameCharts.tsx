import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
  LabelList,
} from "recharts";
import { useGameStore } from "../../../store/useGameStore";
import { Lock } from "lucide-react";

const formatCurrencyShort = (value: number) => {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `${(value / 1000).toFixed(0)}k`;
  return `${value}`;
};

// Tooltip Spécifique pour le Camembert (Juste le % en blanc)
const CustomPieTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900 px-3 py-1 rounded-lg border border-white/10 shadow-xl">
        <span className="text-white font-bold text-sm">
          {Math.round(payload[0].value)}%
        </span>
      </div>
    );
  }
  return null;
};

const LockedChart = ({ label }: { label: string }) => (
  <div className="absolute inset-0 bg-[#1e293b] z-20 flex flex-col items-center justify-center rounded-xl border border-white/5">
    <div className="bg-slate-800 p-4 rounded-full mb-3 shadow-lg shadow-black/20 border border-white/5">
      <Lock className="w-6 h-6 text-slate-400" />
    </div>
    <span className="text-slate-300 font-bold text-xs uppercase tracking-wider">
      {label}
    </span>
    <button className="mt-2 text-[10px] text-indigo-400 hover:text-indigo-300 underline underline-offset-2">
      Acheter l'étude pour voir
    </button>
  </div>
);

export const GameCharts = () => {
  const { history, teams, activeTeamId, myClientTeamId, gameMode } =
    useGameStore();

  const targetId =
    gameMode === "online" && myClientTeamId ? myClientTeamId : activeTeamId;
  const currentTeam = teams.find((t) => t.id === targetId) || teams[0];

  const amIHost = myClientTeamId === null && gameMode === "online";

  const showPDM =
    amIHost || currentTeam?.purchasedStudies.includes("market_share");
  const showPrices =
    amIHost || currentTeam?.purchasedStudies.includes("competitor_prices");
  const showSales =
    amIHost || currentTeam?.purchasedStudies.includes("competitor_sales");

  // --- Données ---
  const allMarketShares = history
    .flatMap((h) => h.teams.map((t) => t.stats.marketShare))
    .filter((val) => val > 0.5);
  let minPDM = 0,
    maxPDM = 100;
  if (allMarketShares.length > 0) {
    const trueMin = Math.min(...allMarketShares);
    const trueMax = Math.max(...allMarketShares);
    minPDM = Math.max(0, Math.floor(trueMin - 2));
    maxPDM = Math.min(100, Math.ceil(trueMax + 2));
    if (maxPDM - minPDM < 5) {
      minPDM = Math.max(0, minPDM - 2);
      maxPDM = Math.min(100, maxPDM + 2);
    }
  }

  const marketShareHistory = history.map((h) => {
    const point: any = { name: `M${h.turn}` };
    h.teams.forEach((t) => {
      point[t.name] = t.stats.marketShare;
    });
    return point;
  });

  const priceData = history.map((h) => {
    const me = h.teams.find((t) => t.id === targetId);
    const avg = h.teams.reduce((acc, t) => acc + t.price, 0) / h.teams.length;
    return {
      name: `M${h.turn}`,
      Moi: me?.price || 0,
      Moyenne: Math.round(avg),
    };
  });

  const pieData = teams
    .filter((t) => t.stats.marketShare > 0)
    .map((t) => ({ name: t.name, value: t.stats.marketShare, color: t.color }));

  return (
    <div className="h-full w-full grid grid-cols-1 lg:grid-cols-2 grid-rows-2 gap-3">
      {/* CHART 1: HISTORIQUE PDM */}
      <div className="bg-[#1e293b]/60 p-3 rounded-xl border border-white/10 flex flex-col min-h-0 min-w-0 relative overflow-hidden">
        {!showPDM && <LockedChart label="Historique PDM" />}
        <h3 className="text-white font-bold mb-1 text-[10px] uppercase tracking-wider flex items-center gap-2 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" /> Historique
          PDM
        </h3>
        <div className="flex-1 min-h-0 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={marketShareHistory}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#334155"
                vertical={false}
              />
              <XAxis dataKey="name" hide />
              <YAxis
                domain={[minPDM, maxPDM]}
                stroke="#94a3b8"
                fontSize={10}
                width={25}
                tickFormatter={(v) => `${Math.round(v)}%`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0f172a",
                  border: "1px solid #334155",
                  fontSize: "11px",
                }}
              />
              {teams.map((t) => (
                <Line
                  key={t.id}
                  type="monotone"
                  dataKey={t.name}
                  stroke={t.color}
                  strokeWidth={t.id === targetId ? 3 : 1}
                  dot={false}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* CHART 2: PRIX */}
      <div className="bg-[#1e293b]/60 p-3 rounded-xl border border-white/10 flex flex-col min-h-0 min-w-0 relative overflow-hidden">
        {!showPrices && <LockedChart label="Prix" />}
        <h3 className="text-white font-bold mb-1 text-[10px] uppercase tracking-wider flex items-center gap-2 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Stratégie
          Prix
        </h3>
        <div className="flex-1 min-h-0 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={priceData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#334155"
                vertical={false}
              />
              <XAxis dataKey="name" stroke="#64748b" fontSize={10} />
              <YAxis
                domain={["auto", "auto"]}
                stroke="#94a3b8"
                fontSize={10}
                width={35}
                unit="€"
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0f172a",
                  border: "1px solid #334155",
                  fontSize: "11px",
                }}
              />
              <Legend
                iconType="plainline"
                wrapperStyle={{ fontSize: "10px", marginTop: "-5px" }}
              />
              <Line
                name="Mon Prix"
                type="stepAfter"
                dataKey="Moi"
                stroke="#10b981"
                strokeWidth={3}
                dot={false}
              />
              <Line
                name="Moyenne"
                type="monotone"
                dataKey="Moyenne"
                stroke="#94a3b8"
                strokeDasharray="4 4"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* CHART 3: REPARTITION (MODIFIÉ) */}
      <div className="bg-[#1e293b]/60 p-3 rounded-xl border border-white/10 flex flex-col min-h-0 min-w-0 relative overflow-hidden">
        {!showPDM && <LockedChart label="Répartition" />}
        {/* TITRE MODIFIÉ */}
        <h3 className="text-white font-bold mb-0 text-center text-[10px] uppercase tracking-wider shrink-0">
          Répartition Parts de Marché
        </h3>
        <div className="flex-1 min-h-0 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius="40%"
                outerRadius="70%"
                paddingAngle={2}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.color}
                    stroke="none"
                  />
                ))}
              </Pie>
              {/* TOOLTIP MODIFIÉ */}
              <Tooltip content={<CustomPieTooltip />} />
              <Legend
                iconSize={8}
                wrapperStyle={{ fontSize: "10px" }}
                layout="vertical"
                verticalAlign="middle"
                align="right"
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* CHART 4: CA */}
      <div className="bg-[#1e293b]/60 p-3 rounded-xl border border-white/10 flex flex-col min-h-0 min-w-0 relative overflow-hidden">
        {!showSales && <LockedChart label="CA" />}
        <h3 className="text-white font-bold mb-1 text-[10px] uppercase tracking-wider flex items-center gap-2 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" /> Chiffre
          d'Affaires
        </h3>
        <div className="flex-1 min-h-0 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={teams}
              layout="vertical"
              margin={{ top: 0, right: 30, left: -20, bottom: 0 }}
              barCategoryGap={4}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#334155"
                horizontal={false}
              />
              <XAxis type="number" hide />
              <YAxis
                dataKey="name"
                type="category"
                stroke="#e2e8f0"
                fontSize={10}
                width={80}
                tick={{ fontWeight: 500, fontSize: 9 }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0f172a",
                  border: "1px solid #334155",
                  fontSize: "11px",
                }}
                formatter={(val: number) => formatCurrencyShort(val)}
              />
              <Bar dataKey="stats.ca" radius={[0, 3, 3, 0]} barSize={12}>
                {teams.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
                <LabelList
                  dataKey="stats.ca"
                  position="right"
                  formatter={formatCurrencyShort}
                  style={{
                    fill: "#94a3b8",
                    fontSize: "9px",
                    fontWeight: "bold",
                  }}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
