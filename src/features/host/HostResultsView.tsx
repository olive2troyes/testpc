import React from "react";
import { useGameStore } from "../../store/useGameStore";
import { useMultiplayer } from "../../context/MultiplayerContext";
import {
  BarChart,
  Bar,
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
} from "recharts";
import {
  ArrowRight,
  Trophy,
  TrendingUp,
  Activity,
  PieChart as PieIcon,
} from "lucide-react";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#1e293b] border border-white/10 p-3 rounded-lg shadow-xl text-xs z-50">
        <p className="font-bold text-white mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-2 mb-1">
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: entry.fill || entry.stroke }}
            ></div>
            <span className="text-slate-300">{entry.name}:</span>
            <span className="font-mono font-bold text-white">
              {typeof entry.value === "number" && entry.value > 1000
                ? entry.value.toLocaleString()
                : entry.value.toFixed(1)}
              {entry.unit || ""}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export const HostResultsView = () => {
  const { teams, history, startNextRound, turn } = useGameStore();
  const { sendMessage } = useMultiplayer();

  const handleNextRound = () => {
    startNextRound();
    sendMessage({ type: "START_NEXT_ROUND" });
  };

  const activeTeams = teams.filter((t) => t.isActive);

  const pieData = activeTeams
    .map((t) => ({
      name: t.name,
      value: t.stats.marketShare,
      color: t.color,
    }))
    .sort((a, b) => b.value - a.value);

  const financialData = activeTeams.map((t) => ({
    name: t.name,
    CA: t.stats.ca,
    Resultat: t.stats.result,
    fill: t.color,
  }));

  const historyData = history.map((h) => {
    const point: any = { name: `M${h.turn}` };
    h.teams
      .filter((t) => t.isActive)
      .forEach((t) => {
        point[t.name] = t.price;
      });
    return point;
  });

  return (
    <div className="h-full flex flex-col bg-[#0f1016] text-white animate-in fade-in overflow-hidden">
      <div className="shrink-0 h-16 flex items-center justify-between px-6 border-b border-white/10 bg-slate-900/50 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="bg-amber-500/20 p-2 rounded-lg border border-amber-500/30">
            <Trophy className="w-5 h-5 text-amber-500" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white leading-tight">
              Résultats Globaux
            </h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
              Fin du Mois #{turn}
            </p>
          </div>
        </div>
        <button
          onClick={handleNextRound}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-lg font-bold text-sm transition-all shadow-lg active:scale-95"
        >
          Mois Suivant <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 p-6 grid grid-cols-1 lg:grid-cols-2 grid-rows-2 gap-6 min-h-0 overflow-hidden">
        <div className="bg-[#1c1f2e] p-5 rounded-2xl border border-white/5 flex flex-col relative overflow-hidden">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-2 shrink-0">
            <PieIcon className="w-4 h-4 text-indigo-400" /> Parts de Marché
          </h3>
          <div className="flex-1 min-h-0 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  innerRadius="55%"
                  outerRadius="80%"
                  paddingAngle={4}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#1c1f2e] p-5 rounded-2xl border border-white/5 flex flex-col relative overflow-hidden">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-2 shrink-0">
            <Activity className="w-4 h-4 text-emerald-400" /> Performance
            Financière
          </h3>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={financialData}
                layout="vertical"
                margin={{ left: 0, right: 30 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#334155"
                  horizontal={true}
                  vertical={false}
                />
                <XAxis type="number" hide />
                <YAxis
                  dataKey="name"
                  type="category"
                  stroke="#94a3b8"
                  width={80}
                  tick={{ fontSize: 11 }}
                />
                <Tooltip
                  content={<CustomTooltip />}
                  cursor={{ fill: "#ffffff10" }}
                />
                <Bar
                  dataKey="Resultat"
                  name="Résultat Net"
                  radius={[0, 4, 4, 0]}
                  barSize={20}
                >
                  {financialData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#1c1f2e] p-5 rounded-2xl border border-white/5 flex flex-col relative overflow-hidden">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-2 shrink-0">
            <TrendingUp className="w-4 h-4 text-amber-400" /> Historique Prix
          </h3>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={historyData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#334155"
                  vertical={false}
                />
                <XAxis
                  dataKey="name"
                  stroke="#64748b"
                  tick={{ fontSize: 10 }}
                />
                <YAxis
                  stroke="#64748b"
                  domain={["auto", "auto"]}
                  width={40}
                  tick={{ fontSize: 10 }}
                />
                <Tooltip content={<CustomTooltip />} />
                {activeTeams.map((t) => (
                  <Line
                    key={t.id}
                    type="stepAfter"
                    dataKey={t.name}
                    stroke={t.color}
                    strokeWidth={2}
                    dot={false}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#1c1f2e] p-0 rounded-2xl border border-white/5 flex flex-col relative overflow-hidden">
          <div className="p-4 border-b border-white/5 bg-slate-900/50">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Classement Général
            </h3>
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar p-2">
            <table className="w-full text-sm text-left">
              <thead className="text-[10px] text-slate-500 uppercase font-bold sticky top-0 bg-[#1c1f2e]">
                <tr>
                  <th className="pb-2 pl-2">#</th>
                  <th className="pb-2">Équipe</th>
                  <th className="pb-2 text-right">Tréso</th>
                  <th className="pb-2 text-right">CA Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {activeTeams
                  .sort((a, b) => b.treasury - a.treasury)
                  .map((t, i) => (
                    <tr key={t.id} className="hover:bg-white/5">
                      <td className="py-3 pl-4 font-mono font-bold text-slate-400">
                        #{i + 1}
                      </td>
                      <td className="py-3 font-bold" style={{ color: t.color }}>
                        {t.name}
                      </td>
                      <td className="py-3 text-right font-mono text-white">
                        {Math.round(t.treasury).toLocaleString()} €
                      </td>
                      <td className="py-3 text-right font-mono text-slate-400">
                        {Math.round(t.stats.ca).toLocaleString()} €
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
