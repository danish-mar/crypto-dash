import React from "react";
import { Card } from "../ui/Card";
import { MarketTable } from "../ui/MarketTable";
import { Coin, SortConfig, SortField, WatchlistItem } from "../../types";

interface MarketViewProps {
  coins: Coin[];
  filteredCoins: Coin[];
  onAddToWatchlist: (coin: Coin) => void;
  onTrade: (coin: Coin, type: "buy" | "sell") => void;
  watchlistIds: string[];
  holdings: { coinId: string; amount: number; id?: string }[];
  sortConfig: SortConfig;
  onSort: (field: SortField) => void;
  selectedCoinId: string | null;
  onRowClick: (coinId: string) => void;
  isTrading: boolean;
}

export const MarketView: React.FC<MarketViewProps> = ({
  coins,
  filteredCoins,
  onAddToWatchlist,
  onTrade,
  watchlistIds,
  holdings,
  sortConfig,
  onSort,
  selectedCoinId,
  onRowClick,
  isTrading,
}) => {
  return (
    <div className="p-8 max-w-7xl mx-auto flex flex-col gap-8">
      <div>
        <h2 className="text-3xl font-black text-white tracking-tight uppercase">Market Overview</h2>
        <p className="text-zinc-500 mt-1">Direct access to the global asset liquidity pool</p>
      </div>

      <Card>
        <MarketTable
          coins={filteredCoins}
          onAddToWatchlist={onAddToWatchlist}
          onTrade={onTrade}
          watchlistIds={watchlistIds}
          holdings={holdings}
          sortConfig={sortConfig}
          onSort={onSort}
          selectedCoinId={selectedCoinId}
          onRowClick={onRowClick}
          isTrading={isTrading}
        />
      </Card>
    </div>
  );
};
