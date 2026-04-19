import { Socket } from "socket.io";
import { ExtendedError } from "socket.io/dist/namespace";

export async function authenticateSocket(socket: Socket, next: (err?: ExtendedError) => void) {
  try {
    const token = socket.handshake.auth.token || socket.handshake.headers.authorization;
    
    if (!token) {
      return next(new Error("Authentication error: No token provided"));
    }

    // TODO: Verify the token against Better Auth or Next.js API.
    // For now, we mock the user data extraction from the token.
    // A production implementation would decode the JWT or query the DB session.
    
    // Mock user details (replace with actual JWT decoding/DB query)
    socket.data = {
      userId: "mock-user-123",
      role: "manager", // manager, driver, kitchen, customer
      tenantId: "mock-tenant-1",
      branchId: "mock-branch-A"
    };

    next();
  } catch (error) {
    next(new Error("Authentication error"));
  }
}
