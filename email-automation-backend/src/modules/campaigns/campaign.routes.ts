import { Router } from "express";
import multer from "multer";
import { uploadRecipientsHandler } from "./campaign.controller";
import { authenticate } from "../auth/auth.middleware";
import { createCampaignHandler } from "./campaign.controller";
import { getCampaignAnalyticsHandler } from "./campaign.analytics.controller";
import { getCampaignsHandler, // Import this
} from "./campaign.controller";


const router = Router();
const upload = multer({ dest: "uploads/" });

router.post(
  "/:id/upload",
  authenticate,
  upload.single("file"),
  uploadRecipientsHandler

);
router.get("/", authenticate, getCampaignsHandler);

router.post("/", authenticate, createCampaignHandler);
router.get(
  "/:id/analytics",
  authenticate,
  getCampaignAnalyticsHandler
);

export default router;
