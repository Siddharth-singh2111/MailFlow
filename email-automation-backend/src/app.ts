import express from "express";
import cors from "cors";
import authRoutes from "./modules/auth/auth.routes";
import campaignRoutes from "./modules/campaigns/campaign.routes";
import trackingRoutes from "./modules/tracking/tracking.routes";

const app = express();

// 1. Configure CORS (Allow Frontend to talk to Backend)
app.use(cors({
  // 👇 Allow both your local environment and your live Vercel app
  origin: ["http://localhost:3000", "https://mailflow-three.vercel.app"],
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  credentials: true
}));

app.use(express.json());

// 2. Register Routes with the correct "/api" prefix
app.use("/api/auth", authRoutes);          // Matches /api/auth
app.use("/api/campaigns", campaignRoutes); // Matches /api/campaigns (Fixes your 404)
app.use("/track", trackingRoutes);         // Keep /track as is (for pixel/downloads)

// 3. Health Check
app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

export default app;