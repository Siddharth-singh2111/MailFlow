import express from "express";
import cors from "cors";
import authRoutes from "./modules/auth/auth.routes";
import campaignRoutes from "./modules/campaigns/campaign.routes";
import trackingRoutes from "./modules/tracking/tracking.routes";
import { sendCampaignEmail } from "./modules/emails/email.service";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/campaigns", campaignRoutes);
app.use("/track", trackingRoutes);
app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

export default app;
