import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";
import { connectDB } from "./server/config/database";
import v1Routes from "./server/routes";
import { createServer } from "http"; // Import http server
import { initSocket } from "./server/services/socketService"; // Import socket initializer

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  await connectDB();

  const app = express();
  const httpServer = createServer(app); // Wrap express app with http server
  const PORT = process.env.PORT || 3000;

  // Initialize WebSockets
  initSocket(httpServer);

  app.use(express.json());

  // Global limiter (100 requests per minute per IP)
  const globalLimiter = rateLimit({
    windowMs: 1 * 60 * 1000,
    max: 100,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      error: "Too many requests. Please try again later.",
    },
  });

  app.use(globalLimiter);

  // Mount API v1 Routes
  app.use("/api/v1", v1Routes);

  // --------------------------
  // DEV / PROD HANDLING
  // --------------------------

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });

    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  httpServer.listen(Number(PORT), "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();