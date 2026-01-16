import { useEffect } from "react";
import { useGameStore } from "./store/useGameStore";
import { useMultiplayer } from "./context/MultiplayerContext";

import { HomePage } from "./features/home/HomePage";
import { HostDashboard } from "./features/host/HostDashboard";
import { GameSession } from "./features/game/GameSession";
import { ClientGameSession } from "./features/game/ClientGameSession";

export default function App() {
  const { phase, setPhase, chooseOnlineGame, myClientTeamId } = useGameStore();
  const { initClient } = useMultiplayer();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const room = params.get("room");
    if (params.get("join") === "true" && room) {
      chooseOnlineGame();
      setPhase("client_lobby");
      initClient(room);
    }
  }, []);

  // 1. PHASE DE JEU (Décisions ou Résultats)
  if (phase === "decision" || phase === "results" || phase === "host_results") {
    // Si l'utilisateur est un Mobile (a un teamId)
    if (myClientTeamId) {
      return <ClientGameSession />;
    }
    // Sinon c'est le PC (Hôte) -> Tableau de bord global
    return <GameSession />;
  }

  // 2. PHASE LOBBY
  if (phase === "host_lobby") return <HostDashboard />;
  if (phase === "client_lobby")
    return (
      <div className="h-screen w-screen bg-[#0f1016] flex items-center justify-center text-white font-black uppercase tracking-widest">
        Connecté !
      </div>
    );

  // 3. ACCUEIL
  return <HomePage />;
}
