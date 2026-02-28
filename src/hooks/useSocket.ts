import { useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";
import { Coin } from "../types";

export const useSocket = () => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [realtimeData, setRealtimeData] = useState<Coin[]>([]);

  useEffect(() => {
    const newSocket = io(window.location.origin);
    setSocket(newSocket);

    newSocket.on("priceUpdate", (data: Coin[]) => {
      setRealtimeData(data);
    });

    return () => {
      newSocket.disconnect();
    };
  }, []);

  return { socket, realtimeData };
};
