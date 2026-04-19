import express from "express";
import http from "http";
import cors from "cors";
import dotenv from "dotenv";
import { setupSocketIO } from "./io";
import { redisSubClient } from "./redis";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);

// Initialize Socket.IO with Redis Adapter
setupSocketIO(server);

// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", service: "socket-server" });
});

const PORT = process.env.PORT || 3001;

server.listen(PORT, () => {
  console.log(`🚀 Socket.IO server is running on port ${PORT}`);
});

// Setup pub/sub listeners from Next.js API
redisSubClient.subscribe("order_ready", "delivery_assigned", (err, count) => {
  if (err) {
    console.error("Failed to subscribe to Redis channels:", err);
  } else {
    console.log(`Subscribed to ${count} channels.`);
  }
});
