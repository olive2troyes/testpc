import { io } from "socket.io-client";

/**
 * Calcule dynamiquement l'URL du serveur.
 * Indispensable pour que le mobile (scan QR) et le PC communiquent sur CodeSandbox.
 */
const getSocketUrl = () => {
  const { hostname } = window.location;

  // Cas 1 : Développement local sur PC
  if (hostname === "localhost" || hostname === "127.0.0.1") {
    return "http://localhost:3000";
  }

  // Cas 2 : Environnement Devbox / CodeSandbox
  // On redirige le trafic du port 5173 (Vite) vers le port 3000 (Node.js)
  return `https://${hostname.replace("-5173", "-3000")}`;
};

const SERVER_URL = getSocketUrl();

// Log utile pour le débogage dans la console du navigateur (F12)
console.log("🔌 Tentative de connexion Socket.io vers :", SERVER_URL);

export const socket = io(SERVER_URL, {
  autoConnect: true,
  transports: ["websocket"], // Évite les erreurs de CORS et les délais de connexion
  reconnection: true,
  reconnectionAttempts: 10, // On augmente les tentatives si le serveur met du temps à démarrer
  reconnectionDelay: 2000,
});
