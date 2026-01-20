import { Router } from "express";
import { authenticate } from "../auth/auth.middleware";
import { createCampaignHandler } from "./campaign.controller";

const router = Router();

router.post("/", authenticate, createCampaignHandler);

export default router;
