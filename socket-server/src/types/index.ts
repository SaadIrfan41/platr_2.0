import { Socket } from "socket.io";

export interface SocketData {
  userId: string;
  role: "manager" | "kitchen" | "driver" | "customer";
  tenantId?: string;
  branchId?: string;
}


