import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";

export function useSocketEvents(complaintId?: string) {
  const queryClient = useQueryClient();

  useEffect(() => {
    const refresh = () => {
      void queryClient.invalidateQueries();
    };

    const interval = window.setInterval(refresh, complaintId ? 5000 : 8000);

    return () => {
      window.clearInterval(interval);
    };
  }, [complaintId, queryClient]);
}
