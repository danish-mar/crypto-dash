import express from "express";
import { getSettings, updateSettings } from "../../controllers/settingsController";
import { protect } from "../../middleware/auth";

const router = express.Router();

router.get("/", protect, getSettings);
router.post("/", protect, updateSettings);

export default router;
