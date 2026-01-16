import { useEffect } from "react";
import { useGameStore } from "../../store/useGameStore";
import { useMultiplayer } from "../../context/MultiplayerContext";
import {
  Wifi,
  User,
  Play,
  ArrowLeft,
  Bot,
  Loader2,
  MousePointerClick,
  Trash2,
  Radio,
} from "lucide-react";

// Carte simple
const Card = ({ children, className, onClick }: any) => (
  <div
    onClick={onClick}
    className={`bg-slate-900/40 border border-white/5 rounded-2xl ${className}`}
  >
    {children}
  </div>
);

export const HostDashboard = () => {
  const { setPhase, teams, players, startGame, toggleTeamStatus, hardReset } =
    useGameStore();
  // On récupère testSignal ici
  const { initHost, peerId, nextPhase, isConnected, testSignal } =
    useMultiplayer();

  useEffect(() => {
    if (!peerId && isConnected) initHost();
  }, [peerId, isConnected]);

  const handleStart = () => {
    nextPhase("decision");
    startGame();
  };

  const joinUrl = `${window.location.origin}?join=true&room=${peerId}`;

  return (
    <div className="h-screen w-screen overflow-hidden bg-[#0f1016] text-slate-100 p-6 flex flex-col font-sans">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-8 shrink-0">
        <button
          onClick={() => setPhase("home")}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition-all"
        >
          <ArrowLeft className="w-5 h-5" /> Retour
        </button>
        <div className="flex gap-4">
          <div
            className={`flex items-center gap-2 px-4 py-2 rounded-full border ${
              isConnected
                ? "bg-emerald-500/10 border-emerald-500/30"
                : "bg-rose-500/10 border-rose-500/30"
            }`}
          >
            <Wifi
              className={`w-4 h-4 ${
                isConnected ? "text-emerald-400" : "text-rose-400 animate-pulse"
              }`}
            />
            <span className="text-[10px] font-black uppercase tracking-widest text-white">
              {isConnected ? "Serveur Actif" : "Connexion..."}
            </span>
          </div>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-0">
        {/* COLONNE GAUCHE */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <Card className="p-8 bg-white flex flex-col items-center justify-center text-center shadow-2xl rounded-[2.5rem]">
            <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-6">
              Scanner pour rejoindre
            </h2>
            <div className="p-4 border-[6px] border-slate-900 rounded-3xl bg-white mb-6">
              {peerId ? (
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(
                    joinUrl
                  )}`}
                  alt="QR Code"
                  className="w-[200px] h-[200px]"
                />
              ) : (
                <div className="h-[200px] w-[200px] flex flex-col items-center justify-center gap-3">
                  <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
                  <span className="text-slate-400 text-xs font-bold uppercase">
                    Génération...
                  </span>
                </div>
              )}
            </div>
            <div className="px-4 py-2 bg-slate-100 rounded-full text-slate-900 font-mono text-sm font-bold">
              ID : {peerId || "---"}
            </div>
          </Card>

          {/* --- ZONE DE TEST RESEAU --- */}
          <div
            className={`p-4 rounded-xl border flex items-center gap-3 transition-all ${
              testSignal
                ? "bg-emerald-500 text-white border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.5)] scale-105"
                : "bg-slate-900 border-white/5 text-slate-500"
            }`}
          >
            <Radio className={`w-6 h-6 ${testSignal ? "animate-ping" : ""}`} />
            <div>
              <div className="text-[10px] font-black uppercase tracking-widest">
                Test Réseau
              </div>
              <div className="text-xs font-mono">
                {testSignal || "En attente de signal..."}
              </div>
            </div>
          </div>

          <div className="bg-slate-900/50 p-6 rounded-[2rem] border border-white/5 mt-auto">
            <button
              onClick={handleStart}
              disabled={!peerId}
              className="w-full py-5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-600 text-white rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-3 transition-all active:scale-95"
            >
              <Play className="w-5 h-5 fill-current" /> Lancer la Partie
            </button>
            <div className="mt-4 flex items-center justify-center gap-2 text-slate-500 text-[10px] font-bold uppercase">
              <MousePointerClick className="w-3 h-3" />
              {players.length} Joueurs connectés
            </div>
          </div>
          <button
            onClick={hardReset}
            className="flex items-center justify-center gap-2 text-rose-500/50 hover:text-rose-500 py-3 text-xs font-bold uppercase"
          >
            <Trash2 className="w-4 h-4" /> Reset
          </button>
        </div>

        {/* COLONNE DROITE : EQUIPES */}
        <div className="lg:col-span-8 overflow-y-auto pr-2 custom-scrollbar">
          {/* ... (Code d'affichage des équipes inchangé) ... */}
          <h2 className="text-2xl font-black text-white mb-6 uppercase tracking-tighter italic">
            Gestion des Équipes
          </h2>
          <div className="grid grid-cols-2 xl:grid-cols-3 gap-4">
            {teams.map((team) => {
              const assignedPlayer = players.find((p) => p.teamId === team.id);
              return (
                <Card
                  key={team.id}
                  onClick={() => !assignedPlayer && toggleTeamStatus(team.id)}
                  className={`p-6 border-2 transition-all cursor-pointer ${
                    assignedPlayer
                      ? "border-emerald-500 bg-emerald-500/10"
                      : "border-white/5 bg-slate-900/40 opacity-60"
                  }`}
                >
                  <div
                    className="w-12 h-12 rounded-xl mb-4 flex items-center justify-center shadow-lg"
                    style={{ backgroundColor: team.color }}
                  >
                    {assignedPlayer ? (
                      <User className="text-white w-6 h-6" />
                    ) : (
                      <Bot className="text-white w-6 h-6" />
                    )}
                  </div>
                  <div className="font-black text-white uppercase text-xs">
                    {team.name}
                  </div>
                  <div
                    className={`text-[10px] mt-1 font-bold ${
                      assignedPlayer ? "text-emerald-400" : "text-slate-500"
                    }`}
                  >
                    {assignedPlayer ? "CONNECTÉ" : "BOT IA"}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
