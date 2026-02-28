import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { WatchlistItem, Coin } from "../types";

export const useWatchlist = () => {
    const queryClient = useQueryClient();

    const { data: watchlist = [], isLoading } = useQuery({
        queryKey: ["watchlist"],
        queryFn: async () => {
            const { data } = await axios.get("/api/v1/watchlist");
            return data as WatchlistItem[];
        },
    });

    const addMutation = useMutation({
        mutationFn: async (coin: Coin) => {
            await axios.post("/api/v1/watchlist", {
                item: { id: coin.id, symbol: coin.symbol, name: coin.name }
            });
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["watchlist"] });
        },
    });

    const removeMutation = useMutation({
        mutationFn: async (id: string) => {
            await axios.delete(`/api/v1/watchlist/${id}`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["watchlist"] });
        },
    });

    return {
        watchlist,
        isLoading,
        addToWatchlist: addMutation.mutate,
        removeFromWatchlist: removeMutation.mutate,
    };
};