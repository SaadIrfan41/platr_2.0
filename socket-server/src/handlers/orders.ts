import { Server, Socket } from "socket.io";

export function registerOrderHandlers(io: Server, socket: Socket) {
  // Join specific order room for customers to track
  socket.on("order:subscribe", (orderId: string) => {
    socket.join(`order:${orderId}`);
    console.log(`Socket ${socket.id} joined room: order:${orderId}`);
  });

  // Example handler if a manager manually broadcasts something (though usually API does this)
  socket.on("order:status_update", (data) => {
    // Only managers/kitchen should be able to do this
    if (socket.data.role === "manager" || socket.data.role === "kitchen") {
      // Validate and broadcast
      io.to(`order:${data.orderId}`).emit("order_updated", data);
      io.to(`branch:${socket.data.branchId}`).emit("order_updated", data);
    }
  });
}
