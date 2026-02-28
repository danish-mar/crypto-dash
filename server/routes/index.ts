import express from "express";
import authRoutes from "./v1/auth.routes";
import marketRoutes from "./v1/market.routes";
import watchlistRoutes from "./v1/watchlist.routes";
import portfolioRoutes from "./v1/portfolio.routes";
import settingsRoutes from "./v1/settings.routes";

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/market", marketRoutes);
router.use("/watchlist", watchlistRoutes);
router.use("/portfolio", portfolioRoutes);
router.use("/settings", settingsRoutes);

export default router;
