import React, { useState } from "react";
import { useGameStore } from "../../store/useGameStore";
import { useMultiplayer } from "../../context/MultiplayerContext";

export const Lobby: React.FC = () => {
  const { phase, players, backToHome, startGame } = useGameStore();
  const { createRoom, joinRoom, roomId, isHost } = useMultiplayer();

  const [joinId, setJoinId] = useState("");
  const [playerName, setPlayerName] = useState("Moi");

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-white bg-blue-900/50 p-8">
      <h1 className="text-4xl font-bold mb-8">
        {phase === "host_lobby" ? "Créer une partie" : "Rejoindre une partie"}
      </h1>

      {/* Création / Rejoindre */}
      {!roomId && phase === "host_lobby" && (
        <div className="flex flex-col gap-4">
          <button
            onClick={createRoom}
            className="px-6 py-3 bg-green-600 rounded hover:bg-green-500 font-bold"
          >
            Héberger une nouvelle partie
          </button>

          <div className="flex gap-2 mt-4">
            <input
              type="text"
              placeholder="ID de la salle..."
              className="px-4 py-2 text-black rounded"
              value={joinId}
              onChange={(e) => setJoinId(e.target.value)}
            />
            <button
              onClick={() => joinRoom(joinId, playerName)}
              className="px-6 py-2 bg-blue-600 rounded hover:bg-blue-500"
            >
              Rejoindre
            </button>
          </div>
        </div>
      )}

      {/* Salle d'attente */}
      {roomId && (
        <div className="bg-white/10 p-8 rounded-xl w-full max-w-2xl">
          <h2 className="text-2xl mb-4">
            Code de la salle :{" "}
            <span className="font-mono text-yellow-400">{roomId}</span>
          </h2>

          <div className="mb-6">
            <h3 className="text-xl border-b border-white/20 pb-2 mb-2">
              Joueurs connectés :
            </h3>
            <ul className="space-y-2">
              {players.map((p) => (
                <li
                  key={p.id}
                  className="flex justify-between items-center bg-black/20 p-2 rounded"
                >
                  <span>{p.name}</span>
                  <span className="text-sm opacity-70">Équipe {p.teamId}</span>
                </li>
              ))}
              {players.length === 0 && (
                <p className="italic opacity-50">En attente de joueurs...</p>
              )}
            </ul>
          </div>

          <div className="flex gap-4 mt-8">
            <button
              onClick={backToHome}
              className="px-4 py-2 bg-gray-600 rounded hover:bg-gray-500"
            >
              Quitter
            </button>
            {isHost && (
              <button
                onClick={startGame}
                className="px-6 py-2 bg-green-600 rounded hover:bg-green-500 font-bold ml-auto"
              >
                Lancer la partie 🚀
              </button>
            )}
          </div>
        </div>
      )}

      {!roomId && (
        <button
          onClick={backToHome}
          className="mt-8 text-sm underline opacity-70"
        >
          Retour au menu
        </button>
      )}
    </div>
  );
};
