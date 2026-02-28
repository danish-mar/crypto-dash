import mongoose from "mongoose";

const settingsSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    slippage: {
      type: String,
      default: "0.5%",
    },
    gasPriority: {
      type: String,
      default: "Fast",
    },
    twoFactor: {
      type: Boolean,
      default: false,
    },
    timeout: {
      type: String,
      default: "1h",
    },
    theme: {
      type: String,
      default: "Dark",
    },
    desktopNotifs: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Settings = mongoose.model("Settings", settingsSchema);
export default Settings;
