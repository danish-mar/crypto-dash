import mongoose from "mongoose";

const portfolioSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    coinId: {
      type: String,
      required: true,
    },
    amount: {
      type: Number,
      default: 0,
    },
    symbol: String,
    name: String,
  },
  {
    timestamps: true,
  }
);

// Unique index for user + coin
portfolioSchema.index({ userId: 1, coinId: 1 }, { unique: true });

export const Portfolio = mongoose.model("Portfolio", portfolioSchema);
