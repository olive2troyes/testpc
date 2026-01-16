const http = require("http");
const { Server } = require("socket.io");

const server = http.createServer((req, res) => {
  res.writeHead(200);
  res.end("Serveur BizzSim Actif");
});

const io = new Server(server, {
  cors: { origin: "*", methods: ["GET", "POST"] },
});

let rooms = {};

io.on("connection", (socket) => {
  // 1. Création et Connexion
  socket.on("create_room", (data, cb) => {
    const roomId = Math.random().toString(36).substring(2, 6).toUpperCase();
    rooms[roomId] = { players: {}, nextId: 1 };
    socket.join(roomId);
    if (cb) cb({ roomId });
  });

  socket.on("join_room", ({ roomId, deviceId, playerName }, cb) => {
    if (!rooms[roomId]) rooms[roomId] = { players: {}, nextId: 1 };
    socket.join(roomId);
    if (!rooms[roomId].players[deviceId])
      rooms[roomId].players[deviceId] = rooms[roomId].nextId++;
    const assignedId = rooms[roomId].players[deviceId];
    if (cb) cb({ success: true, assignedId });
    io.to(roomId).emit("player_joined", { assignedId, playerName, deviceId });
  });

  // 2. Gestion du Jeu
  socket.on("change_phase", ({ roomId, phase }) => {
    io.to(roomId).emit("phase_change", phase);
  });

  socket.on("client_validate", ({ roomId, teamId, decisions }) => {
    console.log(`✅ Validation reçue Equipe ${teamId} -> Salle ${roomId}`);
    io.to(roomId).emit("player_validated", { teamId, decisions });
  });

  // 3. LE TEST RÉSEAU (INDISPENSABLE)
  socket.on("debug_ping", ({ roomId, deviceId }) => {
    console.log(`🔔 TEST RÉSEAU reçu de ${deviceId} pour la salle ${roomId}`);
    // Le serveur renvoie le signal à l'Hôte
    io.to(roomId).emit("debug_pong", { deviceId });
  });
});

server.listen(3000, "0.0.0.0", () => {
  console.log("🚀 SERVEUR REDÉMARRÉ SUR LE PORT 3000");
});
