import { useEffect } from "react";
import { io } from "socket.io-client";
import { useQueryClient } from "@tanstack/react-query";

const socketUrl = import.meta.env.VITE_SOCKET_URL || "http://localhost:5000";

export function useSocketEvents(complaintId?: string) {
  const queryClient = useQueryClient();

  useEffect(() => {
    const socket = io(socketUrl, {
      transports: ["websocket"]
    });

    if (complaintId) {
      socket.emit("join:complaint", complaintId);
    }

    const refresh = () => {
      void queryClient.invalidateQueries();
    };

    socket.on("complaint:created", refresh);
    socket.on("complaint:updated", refresh);
    socket.on("complaint:timeline", refresh);

    return () => {
      socket.disconnect();
    };
  }, [complaintId, queryClient]);
}

