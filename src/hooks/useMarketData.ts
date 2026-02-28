import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Coin } from "../types";

export const useMarketData = () => {
    return useQuery({
        queryKey: ["marketData"],
        queryFn: async () => {
            const { data } = await axios.get("/api/v1/market");
            return data as Coin[];
        },
        refetchInterval: 30000,
    });
};
