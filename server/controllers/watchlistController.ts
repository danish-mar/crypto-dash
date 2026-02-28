import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
import { Watchlist } from "../models/Watchlist";

// @desc    Get user watchlist
// @route   GET /api/v1/watchlist
// @access  Private
export const getWatchlist = async (req: AuthRequest, res: Response) => {
  try {
    const watchlist = await Watchlist.find({ userId: req.user.id }).sort({ createdAt: -1 });
    const mapped = watchlist.map(item => ({
      id: item.coinId,
      symbol: item.symbol,
      name: item.name
    }));
    res.json(mapped);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};

// @desc    Add item to watchlist
// @route   POST /api/v1/watchlist
// @access  Private
export const addToWatchlist = async (req: AuthRequest, res: Response) => {
  const { item } = req.body;

  if (!item || !item.id || !item.name || !item.symbol) {
    return res.status(400).json({ error: "Invalid watchlist item" });
  }

  try {
    // Check if it's already in the watchlist
    const exists = await Watchlist.findOne({ userId: req.user.id, coinId: item.id });

    if (exists) {
      return res.status(400).json({ error: "Coin already in watchlist" });
    }

    await Watchlist.create({
      userId: req.user.id,
      coinId: item.id,
      symbol: item.symbol,
      name: item.name,
    });

    const updatedWatchlist = await Watchlist.find({ userId: req.user.id }).sort({ createdAt: -1 });
    const mapped = updatedWatchlist.map(item => ({
      id: item.coinId,
      symbol: item.symbol,
      name: item.name
    }));
    res.status(201).json(mapped);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};

// @desc    Delete item from watchlist
// @route   DELETE /api/v1/watchlist/:id
// @access  Private
export const removeFromWatchlist = async (req: AuthRequest, res: Response) => {
  try {
    const item = await Watchlist.findOne({ userId: req.user.id, coinId: req.params.id });

    if (!item) {
      return res.status(404).json({ error: "Watchlist item not found" });
    }

    await item.deleteOne();

    const updatedWatchlist = await Watchlist.find({ userId: req.user.id }).sort({ createdAt: -1 });
    const mapped = updatedWatchlist.map(item => ({
      id: item.coinId,
      symbol: item.symbol,
      name: item.name
    }));
    res.json(mapped);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};
