import express from "express";
import { getMarketData } from "../../controllers/marketController";
import rateLimit from "express-rate-limit";

const router = express.Router();

// Stricter limiter for market API (20 per minute)
const marketLimiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 20,
  message: {
    error: "Too many market requests. Slow down.",
  },
});

router.get("/", marketLimiter, getMarketData);

export default router;
