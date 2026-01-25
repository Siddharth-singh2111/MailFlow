// FILE: src/modules/campaigns/campaign.routes.ts

import { Router } from "express";
import multer from "multer";
import { authenticate } from "../auth/auth.middleware";
import {
  createCampaignHandler,
  uploadRecipientsHandler,
  getCampaignsHandler,
  updateCampaignStatusHandler,
  getCampaignHandler,
} from "./campaign.controller";
import { getCampaignAnalyticsHandler } from "./campaign.analytics.controller";

const router = Router();

// Configure storage for both CSVs and Attachments
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    // Unique filename to prevent overwrites
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// 1. Upload Recipients (CSV)
// 'file' matches the formData key sent by frontend for CSV
router.post(
  "/:id/upload",
  authenticate,
  upload.single("file"), 
  uploadRecipientsHandler
);

// 2. Get All Campaigns
router.get("/", authenticate, getCampaignsHandler);

// 3. Create Campaign (Updated for Attachment)
// 'attachment' matches the formData key sent by frontend for PDF/Image
router.post(
  "/", 
  authenticate, 
  upload.single("attachment"), 
  createCampaignHandler
);

// 4. Analytics (From separate controller)
router.get("/:id/analytics", authenticate, getCampaignAnalyticsHandler);

// 5. Update Status (Manual Toggle)
router.patch("/:id/status", authenticate, updateCampaignStatusHandler);
router.get("/:id", authenticate, getCampaignHandler);

export default router;