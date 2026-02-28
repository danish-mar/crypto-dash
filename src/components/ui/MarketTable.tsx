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
  watchlistIds: string[];
  sortConfig: SortConfig;
  onSort: (field: SortField) => void;
  selectedCoinId: string | null;
  onRowClick: (coinId: string) => void;
}

export const MarketTable = ({ coins, onAddToWatchlist, watchlistIds, sortConfig, onSort, selectedCoinId, onRowClick }: MarketTableProps) => {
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
            <th className="px-6 py-4 font-semibold text-right">Action</th>
          </tr>
        </thead>
        <tbody>
          {coins.map((coin) => (
            <motion.tr
              key={coin.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => onRowClick(coin.id)}
              className={`cursor-pointer transition-colors border-b border-[#141414] last:border-0 ${selectedCoinId === coin.id ? "bg-[#1A1B1E]" : "hover:bg-[#1A1B1E]"
                }`}
            >
              <td className="px-6 py-4 text-white flex items-center gap-3">
                <span className="font-semibold">{coin.name}</span>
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
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onAddToWatchlist(coin);
                  }}
                  disabled={watchlistIds.includes(coin.id)}
                  className="p-2 hover:bg-white/5 rounded-lg transition-colors"
                >
                  {watchlistIds.includes(coin.id) ? (
                    <ShieldCheck size={18} className="text-emerald-500" />
                  ) : (
                    <Plus size={18} className="text-zinc-400 hover:text-white" />
                  )}
                </button>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};