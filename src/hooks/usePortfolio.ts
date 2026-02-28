import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export interface Holding {
  coinId: string;
  amount: number;
  symbol: string;
  name: string;
}

export interface TransactionRecord {
  _id: string;
  coinId: string;
  type: "buy" | "sell";
  amount: number;
  priceAtTransaction: number;
  totalUsd: number;
  hash: string;
  status: string;
  symbol?: string;
  name?: string;
  createdAt: string;
}

export const usePortfolio = () => {
  const queryClient = useQueryClient();

  // Fetch portfolio and balance
  const { data, isLoading } = useQuery({
    queryKey: ["portfolio"],
    queryFn: async () => {
      const { data } = await axios.get("/api/v1/portfolio");
      return data as { holdings: Holding[]; balance: number };
    },
  });

  // Fetch transactions
  const { data: transactions = [], isLoading: isTxLoading } = useQuery({
    queryKey: ["transactions"],
    queryFn: async () => {
      const { data } = await axios.get("/api/v1/portfolio/transactions");
      return data as TransactionRecord[];
    },
  });

  // Trade Mutation
  const tradeMutation = useMutation({
    mutationFn: async (params: {
      coinId: string;
      symbol: string;
      name: string;
      type: "buy" | "sell";
      amount: number;
      priceAtTransaction: number;
    }) => {
      const { data } = await axios.post("/api/v1/portfolio/trade", params);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["portfolio"] });
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
    },
  });

  return {
    holdings: data?.holdings || [],
    balance: data?.balance || 0,
    transactions,
    isLoading: isLoading || isTxLoading,
    trade: tradeMutation.mutateAsync,
    isTrading: tradeMutation.isPending,
  };
};
