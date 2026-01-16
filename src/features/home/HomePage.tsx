import { useGameStore } from "../../store/useGameStore";
import { useMultiplayer } from "../../context/MultiplayerContext";
import { Card } from "../../components/ui/Card";
import { Globe, LayoutDashboard, Monitor } from "lucide-react";

export const HomePage = () => {
  // On utilise uniquement les fonctions définies dans ton store
  const { chooseLocalGame, chooseOnlineGame } = useGameStore();
  const { initHost } = useMultiplayer();

  const handleOnlineClick = () => {
    console.log("🌐 Initialisation du mode En Ligne...");

    // 1. Déclenche la création de la salle sur le serveur
    initHost();

    // 2. Utilise la fonction interne du store qui gère gameMode + phase
    chooseOnlineGame();
  };

  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center p-4 bg-[#0f1016] overflow-hidden">
      <div className="text-center mb-12 shrink-0">
        <div className="flex justify-center mb-6">
          <div className="bg-indigo-600 p-5 rounded-[2rem] shadow-[0_0_50px_rgba(79,70,229,0.4)]">
            <LayoutDashboard className="w-14 h-14 text-white" />
          </div>
        </div>
        <h1 className="text-6xl font-black text-white mb-2 tracking-tighter italic">
          BizzSim
        </h1>
        <p className="text-slate-500 text-lg font-medium tracking-wide">
          BUSINESS SIMULATION ENGINE
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl px-4">
        {/* BOUTON MODE LOCAL */}
        <div onClick={chooseLocalGame} className="group cursor-pointer h-full">
          <Card className="h-full p-10 border-white/5 bg-slate-900/40 hover:border-emerald-500/50 hover:bg-slate-800/60 transition-all duration-500 hover:-translate-y-2 shadow-2xl">
            <div className="bg-emerald-500/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 border border-emerald-500/20 group-hover:scale-110 transition-all">
              <Monitor className="w-8 h-8 text-emerald-400" />
            </div>
            <h2 className="text-3xl font-black text-white mb-3 uppercase group-hover:text-emerald-400">
              Local
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed opacity-80">
              Jouez sur cet écran. Parfait pour une démonstration ou un test
              rapide contre l'IA.
            </p>
          </Card>
        </div>

        {/* BOUTON MODE EN LIGNE */}
        <div
          onClick={handleOnlineClick}
          className="group cursor-pointer h-full"
        >
          <Card className="h-full p-10 border-white/5 bg-slate-900/40 hover:border-indigo-500/50 hover:bg-slate-800/60 transition-all duration-500 hover:-translate-y-2 shadow-2xl">
            <div className="bg-indigo-500/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 border border-indigo-500/20 group-hover:scale-110 transition-all">
              <Globe className="w-8 h-8 text-indigo-400" />
            </div>
            <h2 className="text-3xl font-black text-white mb-3 uppercase group-hover:text-indigo-400">
              En Ligne
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed opacity-80">
              Créez un salon. Les joueurs rejoignent via leur mobile pour
              envoyer leurs décisions.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};
