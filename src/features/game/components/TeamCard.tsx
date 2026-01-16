import React from "react";
import { useGameStore } from "../../../store/useGameStore";
import { Card } from "../../../components/ui/Card";
import { Badge } from "../../../components/ui/Badge";
import { RangeInput } from "../../../components/ui/RangeInput";
import { CounterInput } from "../../../components/ui/CounterInput";
import { Team } from "../../../core/types";
import {
  Briefcase,
  Wallet,
  Eye,
  Lock,
  Building,
  Bot,
  ShoppingCart,
  Calculator,
  Check,
  X,
} from "lucide-react";

interface TeamCardProps {
  team: Team;
  isReadOnly?: boolean;
}

const EmptyLine = () => (
  <div className="flex justify-between text-transparent select-none h-5 border-b border-white/0">
    <span>-</span>
    <span className="font-mono">-</span>
  </div>
);

export const TeamCard = ({ team, isReadOnly = false }: TeamCardProps) => {
  const { setPrice, setMarketing, setHiring, toggleStudy, config, turn } =
    useGameStore();

  const STUDY_COST = 2000;

  // Calculs RH
  const currentStaff = team.totalSalespeople;
  const nextStaff = Math.max(1, currentStaff + team.newHires);
  const capacity = currentStaff * config.salesPerSenior;

  // Calculs Prévisionnels
  const costPayroll = nextStaff * config.salaryPerPerson;
  const costMarketing = team.comBudget;
  const costRecruitment =
    team.newHires > 0 ? team.newHires * config.recruitmentCost : 0;
  const costFixed = config.fixedCost;
  const costStudies = team.purchasedStudies.length * STUDY_COST;

  const totalExpenses =
    costPayroll + costMarketing + costRecruitment + costFixed + costStudies;
  const pendingCharges =
    costPayroll + costMarketing + costRecruitment + costFixed;
  const projectedTreasury = team.treasury - pendingCharges;

  const studies = [
    {
      id: "market_share",
      label: "Étude Parts de Marché",
      icon: <Building className="w-4 h-4" />,
    },
    {
      id: "competitor_prices",
      label: "Veille Tarifaire",
      icon: <Eye className="w-4 h-4" />,
    },
    {
      id: "competitor_sales",
      label: "Espionnage CA",
      icon: <Lock className="w-4 h-4" />,
    },
  ];

  return (
    <div className="w-full h-auto lg:h-full relative flex flex-col">
      {/* OVERLAY BOT */}
      {team.isBot && (
        <div className="absolute inset-0 z-50 bg-slate-900/60 backdrop-blur-[2px] flex flex-col items-center justify-center rounded-2xl border border-white/10">
          <div className="bg-slate-800 p-4 rounded-full mb-3 shadow-xl border border-white/10">
            <Bot className="w-10 h-10 text-amber-400" />
          </div>
          <h3 className="text-white font-bold text-2xl mb-2">
            Pilotage Automatique
          </h3>
          <p className="text-slate-300">L'IA gère cette entreprise.</p>
        </div>
      )}

      {/* CONTENEUR PRINCIPAL : Colonne sur mobile, Ligne sur PC (h-full sur PC pour tenir dans l'écran) */}
      <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 h-auto lg:h-full">
        {/* --- COLONNE GAUCHE : COMMERCIAL --- */}
        <Card className="flex-1 flex flex-col border-indigo-500/20 shadow-lg shadow-indigo-900/5 p-5 bg-[#161822] overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/5 shrink-0">
            <div className="flex items-center gap-3">
              <ShoppingCart className="w-5 h-5 text-indigo-400" />
              <h2 className="font-bold text-lg text-white">Commercial</h2>
            </div>
            <Badge variant="neutral">Tour {turn}</Badge>
          </div>

          {/* Corps (Inputs + Détails) */}
          <div className="flex-1 flex flex-col gap-4 min-h-0">
            {/* Inputs */}
            <div className="flex flex-col gap-4 bg-slate-900/40 p-4 rounded-xl border border-white/5 shrink-0">
              <RangeInput
                label="Prix de Vente"
                value={team.price}
                min={1500}
                max={3000}
                step={10}
                unit="€"
                disabled={isReadOnly}
                onChange={(e) => setPrice(team.id, Number(e.target.value))}
              />
              <RangeInput
                label="Budget Publicité"
                value={team.comBudget}
                min={0}
                max={50000}
                step={1000}
                unit="€"
                disabled={isReadOnly}
                onChange={(e) => setMarketing(team.id, Number(e.target.value))}
              />
            </div>

            {/* Détail Dépenses (Scrollable interne sur PC si besoin) */}
            <div className="bg-slate-800/40 rounded-xl p-4 border border-white/5 flex-1 flex flex-col min-h-0">
              <div className="flex items-center gap-2 mb-3 text-slate-400 text-xs font-bold uppercase tracking-wider shrink-0">
                <Calculator className="w-3 h-3" /> Dépenses du Tour
              </div>
              {/* overflow-y-auto ICI permet de scroller juste la liste si l'écran est petit, sans scroller toute la page */}
              <div className="flex-1 overflow-y-auto custom-scrollbar space-y-2 text-sm pr-2">
                <div className="flex justify-between text-slate-400">
                  <span>Salaires ({nextStaff} p.)</span>
                  <span className="font-mono text-white">
                    {Math.round(costPayroll).toLocaleString()} €
                  </span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Marketing</span>
                  <span className="font-mono text-white">
                    {Math.round(costMarketing).toLocaleString()} €
                  </span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Charges Fixes</span>
                  <span className="font-mono text-white">
                    {Math.round(costFixed).toLocaleString()} €
                  </span>
                </div>
                {costRecruitment > 0 && (
                  <div className="flex justify-between text-amber-400">
                    <span>Recrutement</span>
                    <span className="font-mono">
                      {Math.round(costRecruitment).toLocaleString()} €
                    </span>
                  </div>
                )}
                {costStudies > 0 && (
                  <div className="flex justify-between text-indigo-400">
                    <span>Études</span>
                    <span className="font-mono">
                      {Math.round(costStudies).toLocaleString()} €
                    </span>
                  </div>
                )}
                <EmptyLine />
              </div>

              {/* Total Fixe en bas de carte */}
              <div className="shrink-0 pt-2 border-t border-white/10 mt-2">
                <div className="flex justify-between font-bold text-white">
                  <span>Total Dépenses</span>
                  <span className="font-mono">
                    {Math.round(totalExpenses).toLocaleString()} €
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Tréso (Fixe en bas) */}
          <div className="mt-4 pt-3 border-t border-white/5 shrink-0">
            <div className="flex justify-between items-end">
              <div>
                <div className="text-xs text-slate-500 uppercase font-bold mb-1">
                  Tréso. Fin de mois (Est.)
                </div>
                <div
                  className={`text-2xl font-mono font-bold flex items-center gap-2 ${
                    projectedTreasury >= 0
                      ? "text-emerald-400"
                      : "text-rose-400"
                  }`}
                >
                  <Wallet className="w-5 h-5 opacity-50" />
                  {Math.round(projectedTreasury).toLocaleString()} €
                </div>
              </div>
              <div className="text-right">
                <div className="text-[10px] text-slate-600 uppercase font-bold">
                  Actuelle
                </div>
                <div className="text-sm font-mono text-slate-400">
                  {Math.round(team.treasury).toLocaleString()} €
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* --- COLONNE DROITE : STRATÉGIE --- */}
        <Card className="flex-1 flex flex-col border-emerald-500/20 shadow-lg shadow-emerald-900/5 p-5 bg-[#161822] overflow-hidden">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/5 shrink-0">
            <div className="flex items-center gap-3">
              <Briefcase className="w-5 h-5 text-emerald-400" />
              <h2 className="font-bold text-lg text-white">Stratégie & RH</h2>
            </div>
          </div>

          <div className="flex-1 flex flex-col gap-6 min-h-0 overflow-y-auto custom-scrollbar">
            {/* Bloc RH */}
            <div className="bg-slate-900/40 p-4 rounded-xl border border-white/5 shrink-0">
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-slate-950/50 p-3 rounded-xl text-center border border-white/5">
                  <div className="text-[10px] text-slate-500 uppercase font-bold mb-1">
                    Effectif
                  </div>
                  <div className="text-2xl font-bold text-white">
                    {currentStaff}
                  </div>
                </div>
                <div className="bg-slate-950/50 p-3 rounded-xl text-center border border-white/5">
                  <div className="text-[10px] text-slate-500 uppercase font-bold mb-1">
                    Capacité
                  </div>
                  <div className="text-2xl font-bold text-white">
                    {capacity}
                  </div>
                </div>
              </div>
              <CounterInput
                label="Recrutement"
                subLabel={`${config.recruitmentCost}€/pers`}
                value={team.newHires}
                min={-currentStaff + 1}
                max={5}
                disabled={isReadOnly}
                onChange={(val) => setHiring(team.id, val)}
              />
            </div>

            {/* Bloc Études */}
            <div className="space-y-3 shrink-0">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wide mb-2">
                <Eye className="w-4 h-4" /> Bureau d'Études
              </div>
              {studies.map((study) => {
                const isBought = team.purchasedStudies.includes(study.id);
                const canAfford = team.treasury >= STUDY_COST;
                const isDisabled = isReadOnly || (!isBought && !canAfford);
                return (
                  <button
                    key={study.id}
                    disabled={isDisabled}
                    onClick={() => toggleStudy(team.id, study.id, STUDY_COST)}
                    className={`w-full flex items-center justify-between p-3 rounded-xl text-sm font-bold transition-all border group ${
                      isBought
                        ? "bg-emerald-900/20 border-emerald-500/40 text-emerald-400"
                        : isDisabled
                        ? "opacity-50 cursor-not-allowed bg-slate-900"
                        : "bg-slate-800 border-white/5 hover:bg-slate-700"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {isBought ? <Check className="w-4 h-4" /> : study.icon}
                      <span>{study.label}</span>
                    </div>
                    {isBought ? (
                      <span className="text-xs uppercase">Acquis</span>
                    ) : (
                      <span className="flex items-center gap-1 bg-slate-950 px-2 py-1 rounded text-[10px] text-slate-400">
                        {STUDY_COST}€ <Lock className="w-3 h-3" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
