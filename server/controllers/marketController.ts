import { Request, Response } from "express";
import axios from "axios";
import { emitPriceUpdate } from "../services/socketService";

let cache: any = null;
let lastFetch = 0;
const CACHE_DURATION = 60000; // 1 minute

// @desc    Get top market data from CoinGecko
// @route   GET /api/v1/market
// @access  Public
export const getMarketData = async (req: Request, res: Response) => {
  try {
    const now = Date.now();
    
    if (cache && now - lastFetch < CACHE_DURATION) {
      return res.json(cache);
    }

    const { data } = await axios.get(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=true"
    );
    
    cache = data;
    lastFetch = now;

    // Broadcast update to all connected clients
    emitPriceUpdate(data);

    res.json(data);
  } catch (error) {
    console.error("CoinGecko Fetch Error:", error);
    if (cache) return res.json(cache);
    res.status(500).json({ error: "Failed to fetch market data" });
  }
};
