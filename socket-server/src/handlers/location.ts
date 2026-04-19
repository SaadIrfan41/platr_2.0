import { Server, Socket } from "socket.io";
import { redisPubClient } from "../redis";

export function registerLocationHandlers(io: Server, socket: Socket) {
  // High-frequency GPS updates from driver app
  socket.on("location:update", async (data: { lat: number; lng: number; orderId?: string }) => {
    if (socket.data.role !== "driver") return;

    const { lat, lng, orderId } = data;
    const driverId = socket.data.userId;

    // 1. Store in Redis GEO (for radius searches/allocations)
    await redisPubClient.geoadd("drivers:locations", lng, lat, driverId);

    // 2. Broadcast to specific order room so customer sees it
    if (orderId) {
      io.to(`order:${orderId}`).emit("driver:location_updated", { driverId, lat, lng });
    }

    // 3. Broadcast to branch room so manager sees it
    if (socket.data.branchId) {
      io.to(`branch:${socket.data.branchId}`).emit("driver:location_updated", { driverId, lat, lng });
    }
  });
}
