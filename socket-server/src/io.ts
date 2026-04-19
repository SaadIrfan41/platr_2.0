import { Server } from "socket.io";
import { createAdapter } from "@socket.io/redis-adapter";
import { Server as HttpServer } from "http";
import { redisClient, redisSubClient } from "./redis";
import { authenticateSocket } from "./middlewares/auth";
import { registerOrderHandlers } from "./handlers/orders";
import { registerLocationHandlers } from "./handlers/location";

export let io: Server;

export function setupSocketIO(server: HttpServer) {
  io = new Server(server, {
    cors: {
      origin: "*", // Configure this to Next.js frontend URL in production
      methods: ["GET", "POST"],
      credentials: true
    }
  });

  // Use Redis Adapter for scalability
  io.adapter(createAdapter(redisClient, redisSubClient));

  // Authentication Middleware
  io.use(authenticateSocket);

  io.on("connection", (socket) => {
    console.log(`🔌 Client connected: ${socket.id} (User: ${socket.data.userId}, Role: ${socket.data.role})`);

    // Join Tenant / Branch / Driver / Customer rooms based on data
    if (socket.data.tenantId) {
      socket.join(`tenant:${socket.data.tenantId}`);
    }
    if (socket.data.branchId) {
      socket.join(`branch:${socket.data.branchId}`);
    }
    if (socket.data.role === "driver" && socket.data.userId) {
      socket.join(`driver:${socket.data.userId}`);
    }

    // Register Handlers
    registerOrderHandlers(io, socket);
    registerLocationHandlers(io, socket);

    socket.on("disconnect", () => {
      console.log(`❌ Client disconnected: ${socket.id}`);
    });
  });

  // Listen to external Redis Pub/Sub events from Next.js API
  redisSubClient.on("message", (channel, message) => {
    try {
      const data = JSON.parse(message);
      if (channel === "order_ready") {
        // Emit to the specific branch manager room
        io.to(`branch:${data.branchId}`).emit("order_ready", data);
      } else if (channel === "delivery_assigned") {
        // Emit to the specific driver room
        io.to(`driver:${data.driverId}`).emit("delivery_assigned", data);
        
        // Optionally emit to order room for customer live tracking
        if (data.orderId) {
          io.to(`order:${data.orderId}`).emit("delivery_assigned", data);
        }
      }
    } catch (err) {
      console.error(`Error processing Redis message on channel ${channel}:`, err);
    }
  });

  return io;
}
