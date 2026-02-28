import { Response } from "express";
import Settings from "../models/Settings";
import { AuthRequest } from "../middleware/auth";

// @desc    Get user settings
// @route   GET /api/v1/settings
// @access  Private
export const getSettings = async (req: AuthRequest, res: Response) => {
  try {
    let settings = await Settings.findOne({ userId: req.user.id });
    
    if (!settings) {
      // Create default settings if not exists
      settings = await Settings.create({ userId: req.user.id });
    }
    
    res.json(settings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};

// @desc    Update user settings
// @route   POST /api/v1/settings
// @access  Private
export const updateSettings = async (req: AuthRequest, res: Response) => {
  try {
    const settings = await Settings.findOneAndUpdate(
      { userId: req.user.id },
      { $set: req.body },
      { new: true, upsert: true }
    );
    
    res.json(settings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};
