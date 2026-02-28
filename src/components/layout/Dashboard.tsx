import { useState, useMemo, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Card } from "../ui/Card";
import { StatCard } from "../ui/StatCard";
import Header from "./Header";
import { Sidebar } from "./Sidebar";
import { Coin, WatchlistItem, SortConfig, SortField, TabType } from "../../types";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { TrendingUp, Activity, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { MarketTable } from "../ui/MarketTable";
import { WatchlistSidebar } from "../ui/WatchlistSidebar";
import { TrendingView } from "../views/TrendingView";
import { SettingsView } from "../views/SettingsView";
import { ActivityView } from "../views/ActivityView";

import { usePortfolio } from "../../hooks/usePortfolio";
import { useSocket } from "../../hooks/useSocket";
import { PortfolioView } from "../views/PortfolioView";
import { MarketView } from "../views/MarketView";

export default function Dashboard() {
  const queryClient = useQueryClient();
  const { holdings, balance, trade, isTrading } = usePortfolio();
  const { realtimeData } = useSocket();

  const [walletConnected, setWalletConnected] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [activeTab, setActiveTab] = useState<TabType>("dashboard");
  const [selectedCoinId, setSelectedCoinId] = useState<string | null>(null);
  const [sortConfig, setSortConfig] = useState<SortConfig>({
    field: "market_cap",
    direction: "desc",
  });

  // Fetch Market Data (Initial/Fallback)
  const { data: initialCoins = [] } = useQuery({
    queryKey: ["marketData"],
    queryFn: async () => {
      const res = await axios.get("/api/v1/market");
      return Array.isArray(res.data) ? res.data : [];
    },
    refetchOnWindowFocus: false,
    staleTime: 1000 * 60 * 5,
  });

  // Use realtimeData if available, fallback to initialCoins
  const coins = realtimeData.length > 0 ? realtimeData : initialCoins;

  // Set default selected coin
  useEffect(() => {
    if (coins.length > 0 && !selectedCoinId) {
      setSelectedCoinId(coins[0].id);
    }
  }, [coins, selectedCoinId]);

  // Fetch Watchlist
  const { data: watchlist = [] } = useQuery({
    queryKey: ["watchlist"],
    queryFn: async () => {
      const res = await axios.get("/api/v1/watchlist");
      return res.data as WatchlistItem[];
    },
  });

  const addToWatchlist = useMutation({
    mutationFn: (coin: Coin) =>
      axios.post("/api/v1/watchlist", {
        item: { id: coin.id, symbol: coin.symbol, name: coin.name },
      }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["watchlist"] }),
  });

  const removeFromWatchlist = useMutation({
    mutationFn: (id: string) =>
      axios.delete(`/api/v1/watchlist/${id}`),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["watchlist"] }),
  });

  const handleTrade = async (coin: Coin, type: "buy" | "sell") => {
    const amountStr = window.prompt(`How much ${coin.symbol.toUpperCase()} do you want to ${type}?`, "1");
    if (!amountStr) return;
    
    const amount = parseFloat(amountStr);
    if (isNaN(amount) || amount <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    try {
      await trade({
        coinId: coin.id,
        symbol: coin.symbol,
        name: coin.name,
        type,
        amount,
        priceAtTransaction: coin.current_price,
      });
      // Portfolio state is updated via React Query invalidate in usePortfolio
    } catch (err: any) {
      console.error("Trade execution failed:", err);
      alert(err.response?.data?.error || "Trade failed");
    }
  };

  const filteredCoins = useMemo(() => {
    const filtered = coins.filter(
      (c: Coin) =>
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.symbol.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return filtered.sort((a, b) => {
      const field = sortConfig.field;
      const valA = a[field] as string | number;
      const valB = b[field] as string | number;

      if (typeof valA === "string" && typeof valB === "string") {
        return sortConfig.direction === "asc"
          ? valA.localeCompare(valB)
          : valB.localeCompare(valA);
      }

      return sortConfig.direction === "asc"
        ? (valA as number) - (valB as number)
        : (valB as number) - (valA as number);
    });
  }, [coins, searchQuery, sortConfig]);

  const handleSort = (field: SortField) => {
    setSortConfig((prev) => ({
      field,
      direction: prev.field === field && prev.direction === "desc" ? "asc" : "desc",
    }));
  };

  const selectedCoinData = useMemo(() => {
    return coins.find((c: Coin) => c.id === selectedCoinId) || coins[0];
  }, [coins, selectedCoinId]);

  const watchlistIds = Array.isArray(watchlist) ? watchlist.map((i: WatchlistItem) => i.id) : [];

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-zinc-300 font-sans">
      <Sidebar activeTab={activeTab} onChangeTab={setActiveTab} />

      <main className="pl-64 focus:outline-none">
        <Header
          walletConnected={walletConnected}
          setWalletConnected={setWalletConnected}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        {activeTab === "dashboard" ? (
          <div className="p-8 max-w-7xl mx-auto grid grid-cols-12 gap-8">
            {/* ... stats and market section ... */}
            <div className="col-span-12 grid grid-cols-1 md:grid-cols-4 gap-6">
              <StatCard title="Wallet Balance" value={`$${balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`} change={0} icon={Activity} />
              <StatCard title="Global Market Cap" value="$2.48T" change={2.4} icon={TrendingUp} />
              <StatCard title="24h Volume" value="$84.2B" change={-1.2} icon={Activity} />
              <StatCard title="BTC Dominance" value="52.4%" change={0.8} icon={ShieldCheck} />
            </div>

            <div className="col-span-12 lg:col-span-8 space-y-6">
              {/* Selected Coin Details and Chart */}
              <Card>
                <div className="w-full p-6">
                  {/* ... chart header ... */}
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 rounded-full bg-[#151619] border border-[#141414] flex items-center justify-center text-white font-bold">
                      {selectedCoinData?.symbol?.substring(0, 2).toUpperCase() || "$"}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{selectedCoinData?.name || "Asset"}</h3>
                      <div className="flex items-center gap-2">
                        <span className="text-zinc-500 font-mono text-sm uppercase">{selectedCoinData?.symbol}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${selectedCoinData?.price_change_percentage_24h >= 0 ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"}`}>
                          {selectedCoinData?.price_change_percentage_24h > 0 ? "+" : ""}{selectedCoinData?.price_change_percentage_24h?.toFixed(2)}%
                        </span>
                      </div>
                    </div>
                    <div className="ml-auto text-right">
                      <div className="text-2xl font-mono text-white font-bold">${selectedCoinData?.current_price?.toLocaleString()}</div>
                      <div className="text-xs text-zinc-500">Current Price</div>
                    </div>
                  </div>

                  {selectedCoinData && (
                    <ResponsiveContainer width="100%" aspect={2.5} minWidth={1} minHeight={1}>
                      <AreaChart
                        data={(selectedCoinData.sparkline_in_7d?.price ?? []).map(
                          (p: number, i: number) => ({
                            time: i,
                            price: p,
                          })
                        )}
                      >
                        <defs>
                          <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={selectedCoinData?.price_change_percentage_24h >= 0 ? "#10b981" : "#ef4444"} stopOpacity={0.3} />
                            <stop offset="95%" stopColor={selectedCoinData?.price_change_percentage_24h >= 0 ? "#10b981" : "#ef4444"} stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#141414" />
                        <XAxis dataKey="time" hide />
                        <YAxis hide domain={["auto", "auto"]} />
                        <Tooltip
                          contentStyle={{ backgroundColor: "#151619", border: "1px solid #141414", borderRadius: "8px" }}
                          itemStyle={{ color: selectedCoinData?.price_change_percentage_24h >= 0 ? "#10b981" : "#ef4444" }}
                          formatter={(value: any) => [`$${Number(value).toLocaleString()}`, "Price"]}
                          labelFormatter={() => ""}
                        />
                        <Area
                          type="monotone"
                          dataKey="price"
                          stroke={selectedCoinData?.price_change_percentage_24h >= 0 ? "#10b981" : "#ef4444"}
                          fillOpacity={1}
                          fill="url(#colorPrice)"
                          strokeWidth={2}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </Card>

              {/* Market Table */}
              <Card>
                <MarketTable
                  coins={filteredCoins}
                  onAddToWatchlist={(c) => addToWatchlist.mutate(c)}
                  onTrade={handleTrade}
                  watchlistIds={watchlistIds}
                  holdings={holdings}
                  sortConfig={sortConfig}
                  onSort={handleSort}
                  selectedCoinId={selectedCoinId}
                  onRowClick={setSelectedCoinId}
                  isTrading={isTrading}
                />
              </Card>
            </div>

            {/* Sidebar/Watchlist */}
            <div className="col-span-12 lg:col-span-4 max-h-[calc(100vh-10rem)] overflow-y-auto pr-2 custom-scrollbar">
              <WatchlistSidebar items={Array.isArray(watchlist) ? watchlist : []} onRemove={(id) => removeFromWatchlist.mutate(id)} />
            </div>
          </div>
        ) : activeTab === "market" ? (
          <MarketView
            coins={coins}
            filteredCoins={filteredCoins}
            onAddToWatchlist={(c) => addToWatchlist.mutate(c)}
            onTrade={handleTrade}
            watchlistIds={watchlistIds}
            holdings={holdings}
            sortConfig={sortConfig}
            onSort={handleSort}
            selectedCoinId={selectedCoinId}
            onRowClick={setSelectedCoinId}
            isTrading={isTrading}
          />
        ) : activeTab === "portfolio" ? (
          <PortfolioView />
        ) : activeTab === "activity" ? (
          <ActivityView />
        ) : activeTab === "trending" ? (
          <TrendingView />
        ) : activeTab === "settings" ? (
          <SettingsView />
        ) : (
          <div className="p-8 max-w-7xl mx-auto h-[80vh] flex flex-col items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-20 h-20 rounded-full bg-[#151619] border border-[#141414] flex items-center justify-center mb-6"
            >
              {(activeTab as string) === "activity" && <Activity size={32} className="text-emerald-500" />}
              {(activeTab as string) === "trending" && <TrendingUp size={32} className="text-emerald-500" />}
              {(activeTab as string) === "settings" && <ShieldCheck size={32} className="text-emerald-500" />}
            </motion.div>
            <h2 className="text-4xl font-black text-white mb-4 uppercase tracking-widest">{activeTab} View</h2>
            <p className="text-zinc-500 text-lg">This module is currently disabled or under development.</p>
            <button
              onClick={() => setActiveTab("dashboard")}
              className="mt-8 px-6 py-3 rounded-xl bg-emerald-500/10 text-emerald-400 font-semibold hover:bg-emerald-500/20 transition-all"
            >
              Return Home
            </button>
          </div>
        )}
      </main>
    </div>
  );
}