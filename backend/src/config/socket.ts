import type { Server as HttpServer } from "node:http";
import { Server } from "socket.io";
import { env } from "./env.js";

let io: Server | null = null;

export function initSocket(server: HttpServer) {
  io = new Server(server, {
    cors: {
      origin: env.CLIENT_URL,
      credentials: true
    }
  });

  io.on("connection", (socket) => {
    socket.on("join:complaint", (complaintId: string) => {
      socket.join(`complaint:${complaintId}`);
    });
  });

  return io;
}

export function getSocket() {
  if (!io) {
    throw new Error("Socket.io has not been initialized");
  }

  return io;
}

