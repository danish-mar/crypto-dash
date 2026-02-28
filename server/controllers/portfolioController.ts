import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
import { User } from "../models/User";
import { Portfolio } from "../models/Portfolio";
import { Transaction } from "../models/Transaction";
import mongoose from "mongoose";

// @desc    Get user portfolio holdings
// @route   GET /api/v1/portfolio
// @access  Private
export const getPortfolio = async (req: AuthRequest, res: Response) => {
  try {
    const portfolio = await Portfolio.find({ userId: req.user.id });
    const user = await User.findById(req.user.id).select("walletBalance");

    const mappedHoldings = portfolio.map(h => ({
      id: h.coinId,
      coinId: h.coinId,
      amount: h.amount,
      symbol: h.symbol,
      name: h.name
    }));

    res.json({
      holdings: mappedHoldings,
      balance: user?.walletBalance ?? 0,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};

// @desc    Get user transactions
// @route   GET /api/v1/portfolio/transactions
// @access  Private
export const getTransactions = async (req: AuthRequest, res: Response) => {
  try {
    const transactions = await Transaction.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(transactions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};

// @desc    Buy or Sell an asset
// @route   POST /api/v1/portfolio/trade
// @access  Private
export const tradeAsset = async (req: AuthRequest, res: Response) => {
  const { coinId, symbol, name, type, amount, priceAtTransaction } = req.body;

  if (!coinId || !type || !amount || !priceAtTransaction) {
    return res.status(400).json({ error: "Missing required trade details" });
  }

  if (amount <= 0) {
      return res.status(400).json({ error: "Amount must be greater than zero" });
  }

  const totalUsd = amount * priceAtTransaction;
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const user = await User.findById(req.user.id).session(session);
    if (!user) throw new Error("User not found");

    if (type === "buy") {
      if ((user.walletBalance || 0) < totalUsd) {
        throw new Error("Insufficient balance");
      }

      // Deduct balance
      user.walletBalance = (user.walletBalance || 0) - totalUsd;
      await user.save({ session });

      // Update Portfolio
      let holding = await Portfolio.findOne({ userId: req.user.id, coinId }).session(session);
      if (holding) {
        holding.amount += amount;
        await holding.save({ session });
      } else {
        await Portfolio.create([{
          userId: req.user.id,
          coinId,
          symbol,
          name,
          amount,
        }], { session });
      }
    } else if (type === "sell") {
      let holding = await Portfolio.findOne({ userId: req.user.id, coinId }).session(session);
      if (!holding || holding.amount < amount) {
        throw new Error("Insufficient holdings to sell");
      }

      // Add to balance
      user.walletBalance = (user.walletBalance || 0) + totalUsd;
      await user.save({ session });

      // Update Portfolio
      holding.amount -= amount;
      if (holding.amount <= 0) {
        await holding.deleteOne({ session });
      } else {
        await holding.save({ session });
      }
    } else {
      throw new Error("Invalid trade type");
    }

    // Create Transaction Record
    const hash = "0x" + Math.random().toString(16).slice(2, 10) + Math.random().toString(16).slice(2, 10);
    await Transaction.create([{
      userId: req.user.id,
      coinId,
      symbol,
      name,
      type,
      amount,
      priceAtTransaction,
      totalUsd,
      hash,
      status: "Success",
    }], { session });

    await session.commitTransaction();
    session.endSession();

    const updatedPortfolio = await Portfolio.find({ userId: req.user.id });
    const mappedHoldings = updatedPortfolio.map(h => ({
      id: h.coinId,
      coinId: h.coinId,
      amount: h.amount,
      symbol: h.symbol,
      name: h.name
    }));

    res.json({
      balance: user.walletBalance,
      holdings: mappedHoldings,
      message: `Successfully ${type === 'buy' ? 'bought' : 'sold'} ${amount} ${symbol}`
    });

  } catch (error: any) {
    await session.abortTransaction();
    session.endSession();
    console.error("Trade Error:", error.message);
    res.status(400).json({ error: error.message || "Trade failed" });
  }
};
