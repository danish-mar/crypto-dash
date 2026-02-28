export interface Coin {
  id: string;
  symbol: string;
  name: string;
  current_price: number;
  price_change_percentage_24h: number;
  market_cap: number;
  sparkline_in_7d?: { price: number[] };
}

export interface WatchlistItem {
  id: string;
  symbol: string;
  name: string;
}

export type SortField = "name" | "market_cap" | "current_price" | "price_change_percentage_24h";

export interface SortConfig {
  field: SortField;
  direction: "asc" | "desc";
}

export type TabType = "dashboard" | "activity" | "trending" | "settings" | "portfolio" | "market";
