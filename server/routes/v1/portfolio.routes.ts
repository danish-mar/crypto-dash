import express from "express";
import {
  getPortfolio,
  getTransactions,
  tradeAsset,
} from "../../controllers/portfolioController";
import { protect } from "../../middleware/auth";

const router = express.Router();

router.route("/").get(protect, getPortfolio);
router.route("/transactions").get(protect, getTransactions);
router.route("/trade").post(protect, tradeAsset);

export default router;
