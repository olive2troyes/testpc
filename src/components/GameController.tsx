import React, { useEffect } from "react";
// Ici on remonte d'un seul niveau car on est dans src/components/
import { useMultiplayer } from "../context/MultiplayerContext";
import { useGameStore } from "../store/useGameStore";

export const GameController = () => {
  const { lastMessage, sendMessage, p2pMode, isConnected } = useMultiplayer();
  const { handleHello, setPhase, updateTeamDecisions } = useGameStore();

  useEffect(() => {
    if (p2pMode === "client" && isConnected) sendMessage({ type: "JOIN_REQUEST" });
  }, [p2pMode, isConnected]);

  useEffect(() => {
    if (!lastMessage) return;
    const { type, payload } = lastMessage;

    if (p2pMode === "host") {
        if (type === "JOIN_REQUEST") {
            const result = handleHello("Joueur-" + Date.now());
            if (result) sendMessage({ type: "JOIN_SUCCESS", payload: result });
            else sendMessage({ type: "ERROR", payload: "Partie complète" });
        }
        if (type === "CLIENT_VALIDATE") {
            updateTeamDecisions(payload.teamId, payload.decisions);
        }
    }

    if (p2pMode === "client") {
        if (type === "JOIN_SUCCESS") {
            useGameStore.setState({ myClientTeamId: payload.teamId, phase: "client_lobby" });
        }
        if (type === "START_GAME") {
            useGameStore.setState({ teams: payload.teams, turn: payload.turn, phase: "decision" });
        }
        if (type === "SYNC_RESULTS") {
            useGameStore.setState({ teams: payload.teams, history: payload.history, turn: payload.turn, phase: "results" });
        }
        if (type === "START_NEXT_ROUND") {
             useGameStore.getState().startNextRound();
        }
        if (type === "ERROR") {
            alert(payload);
            setPhase("home");
        }
    }
  }, [lastMessage, p2pMode]);

  return null;
};