import { Router } from "express";
import multer from "multer";
import { uploadRecipientsHandler } from "./campaign.controller";
import { authenticate } from "../auth/auth.middleware";
import { createCampaignHandler } from "./campaign.controller";

const router = Router();
const upload = multer({ dest: "uploads/" });

router.post(
  "/:id/upload",
  authenticate,
  upload.single("file"),
  uploadRecipientsHandler
);

router.post("/", authenticate, createCampaignHandler);

export default router;
