import React, { createContext, useContext, useState, useEffect } from "react";
import { socket } from "../core/services/socket";
import { useGameStore } from "../store/useGameStore";

const MultiplayerContext = createContext<any>(null);

export const MultiplayerProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [peerId, setPeerId] = useState<string | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [testSignal, setTestSignal] = useState<string | null>(null);
  const { addPlayer, setPhase, setMyClientTeamId, updateTeamDecisions } =
    useGameStore();

  useEffect(() => {
    socket.on("connect", () => setIsConnected(true));
    socket.on("disconnect", () => setIsConnected(false));

    socket.on("player_joined", (data: any) => {
      addPlayer({
        id: Math.random().toString(),
        name: `Joueur ${data.assignedId}`,
        teamId: Number(data.assignedId),
      });
    });

    socket.on("phase_change", (newPhase: string) => setPhase(newPhase as any));

    // Réception de la validation (PC)
    socket.on("player_validated", (data: any) => {
      console.log("Validation reçue :", data);
      updateTeamDecisions(Number(data.teamId), data.decisions);
    });

    // Réception du test réseau (PC)
    socket.on("debug_pong", (data: any) => {
      console.log("Signal reçu !");
      setTestSignal(`Signal OK (Device: ${data.deviceId})`);
      setTimeout(() => setTestSignal(null), 3000);
    });

    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.off("player_joined");
      socket.off("phase_change");
      socket.off("player_validated");
      socket.off("debug_pong");
    };
  }, []);

  const initHost = () => {
    socket.emit("create_room", {}, (res: any) => {
      if (res?.roomId) setPeerId(res.roomId);
    });
  };

  const initClient = (roomId: string) => {
    setPeerId(roomId);
    const state = useGameStore.getState();
    if (state.myClientTeamId) return;

    let deviceId = localStorage.getItem("bizzsim_device_id");
    if (!deviceId) {
      deviceId = Math.random().toString(36).substring(7);
      localStorage.setItem("bizzsim_device_id", deviceId);
    }
    socket.emit(
      "join_room",
      { roomId, deviceId, playerName: "Mobile" },
      (res: any) => {
        if (res?.success) setMyClientTeamId(Number(res.assignedId));
      }
    );
  };

  const nextPhase = (phase: string) =>
    socket.emit("change_phase", { roomId: peerId, phase });

  // --- FONCTIONS D'ENVOI (MOBILE) ---

  const getRoomIdSafe = () => {
    // Priorité 1 : Variable interne. Priorité 2 : URL (pour résister au refresh)
    return peerId || new URLSearchParams(window.location.search).get("room");
  };

  const sendDecision = (teamId: number, decisions: any) => {
    updateTeamDecisions(teamId, decisions);
    const targetRoom = getRoomIdSafe();
    if (targetRoom) {
      socket.emit("client_validate", {
        roomId: targetRoom,
        teamId: Number(teamId),
        decisions,
      });
    }
  };

  const sendDebugPing = () => {
    const targetRoom = getRoomIdSafe();
    const deviceId = localStorage.getItem("bizzsim_device_id") || "Unknown";
    if (targetRoom) {
      console.log("🔔 Envoi PING vers " + targetRoom);
      socket.emit("debug_ping", { roomId: targetRoom, deviceId });
    } else {
      alert(
        "Erreur : Impossible de trouver la salle (Room ID). Scannez le QR Code."
      );
    }
  };

  return (
    <MultiplayerContext.Provider
      value={{
        initHost,
        initClient,
        peerId,
        isConnected,
        nextPhase,
        sendDecision,
        sendDebugPing,
        testSignal,
      }}
    >
      {children}
    </MultiplayerContext.Provider>
  );
};

export const useMultiplayer = () => useContext(MultiplayerContext);
