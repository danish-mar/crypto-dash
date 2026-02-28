import { motion } from "motion/react";
import { Plus, ShieldCheck, ArrowUpRight, ArrowDownRight, ChevronUp, ChevronDown } from "lucide-react";
import { Coin } from "../../types";

export type SortField = "name" | "current_price" | "price_change_percentage_24h" | "market_cap";
export type SortDirection = "asc" | "desc";

export interface SortConfig {
  field: SortField;
  direction: SortDirection;
}

interface MarketTableProps {
  coins: Coin[];
  onAddToWatchlist: (coin: Coin) => void;
  onTrade: (coin: Coin, type: "buy" | "sell") => void;
  watchlistIds: string[];
  holdings: { coinId: string; amount: number }[];
  sortConfig: SortConfig;
  onSort: (field: SortField) => void;
  selectedCoinId: string | null;
  onRowClick: (coinId: string) => void;
  isTrading?: boolean;
}

export const MarketTable = ({ 
  coins, 
  onAddToWatchlist, 
  onTrade,
  watchlistIds, 
  holdings,
  sortConfig, 
  onSort, 
  selectedCoinId, 
  onRowClick,
  isTrading
}: MarketTableProps) => {
  return (
    <div className="w-full overflow-x-auto text-left">
      <table className="w-full text-sm text-left">
        <thead className="text-xs text-zinc-500 uppercase bg-[#141414] border-b border-[#1A1B1E]">
          <tr>
            <th className="px-6 py-4 font-semibold cursor-pointer hover:text-white transition-colors" onClick={() => onSort("name")}>
              <div className="flex items-center gap-2">Asset {sortConfig.field === "name" && (sortConfig.direction === "asc" ? <ChevronUp size={14} /> : <ChevronDown size={14} />)}</div>
            </th>
            <th className="px-6 py-4 font-semibold cursor-pointer hover:text-white transition-colors" onClick={() => onSort("current_price")}>
              <div className="flex items-center gap-2">Price {sortConfig.field === "current_price" && (sortConfig.direction === "asc" ? <ChevronUp size={14} /> : <ChevronDown size={14} />)}</div>
            </th>
            <th className="px-6 py-4 font-semibold cursor-pointer hover:text-white transition-colors" onClick={() => onSort("price_change_percentage_24h")}>
              <div className="flex items-center gap-2">24h Change {sortConfig.field === "price_change_percentage_24h" && (sortConfig.direction === "asc" ? <ChevronUp size={14} /> : <ChevronDown size={14} />)}</div>
            </th>
            <th className="px-6 py-4 font-semibold cursor-pointer hover:text-white transition-colors" onClick={() => onSort("market_cap")}>
              <div className="flex items-center gap-2">Volume {sortConfig.field === "market_cap" && (sortConfig.direction === "asc" ? <ChevronUp size={14} /> : <ChevronDown size={14} />)}</div>
            </th>
            <th className="px-6 py-4 font-semibold text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {coins.map((coin) => {
            const holding = holdings.find(h => h.coinId === coin.id);
            return (
              <motion.tr
                key={coin.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={() => onRowClick(coin.id)}
                className={`cursor-pointer transition-colors border-b border-[#141414] last:border-0 ${selectedCoinId === coin.id ? "bg-[#1A1B1E]" : "hover:bg-[#1A1B1E]"
                  }`}
              >
                <td className="px-6 py-4 text-white flex items-center gap-3">
                  <div className="flex flex-col">
                    <span className="font-semibold">{coin.name}</span>
                    {holding && (
                      <span className="text-[10px] text-emerald-500">Owned: {holding.amount.toFixed(4)}</span>
                    )}
                  </div>
                  <span className="text-xs text-zinc-500 uppercase">{coin.symbol}</span>
                </td>
                <td className="px-6 py-4 text-white font-mono">
                  ${coin.current_price.toLocaleString()}
                </td>
                <td
                  className={`px-6 py-4 ${coin.price_change_percentage_24h >= 0
                      ? "text-emerald-400"
                      : "text-red-400"
                    }`}
                >
                  {coin.price_change_percentage_24h >= 0 ? (
                    <ArrowUpRight size={14} className="inline mr-1" />
                  ) : (
                    <ArrowDownRight size={14} className="inline mr-1" />
                  )}
                  {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
                </td>
                <td className="px-6 py-4 text-zinc-400">
                  ${(coin.market_cap / 1e9).toFixed(2)}B
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onTrade(coin, "buy");
                      }}
                      disabled={isTrading}
                      className="px-2 py-1 bg-emerald-500/10 text-emerald-500 rounded text-xs hover:bg-emerald-500/20 transition-colors disabled:opacity-50"
                    >
                      {isTrading ? "..." : "Buy"}
                    </button>
                    {holding && holding.amount > 0 && (
                       <button
                       onClick={(e) => {
                         e.stopPropagation();
                         onTrade(coin, "sell");
                       }}
                       disabled={isTrading}
                       className="px-2 py-1 bg-red-500/10 text-red-500 rounded text-xs hover:bg-red-500/20 transition-colors disabled:opacity-50"
                     >
                       {isTrading ? "..." : "Sell"}
                     </button>
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToWatchlist(coin);
                      }}
                      disabled={watchlistIds.includes(coin.id)}
                      className="p-1 hover:bg-white/5 rounded transition-colors"
                    >
                      {watchlistIds.includes(coin.id) ? (
                        <ShieldCheck size={16} className="text-emerald-500" />
                      ) : (
                        <Plus size={16} className="text-zinc-500 hover:text-white" />
                      )}
                    </button>
                  </div>
                </td>
              </motion.tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};