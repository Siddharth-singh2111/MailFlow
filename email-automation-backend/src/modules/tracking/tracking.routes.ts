// FILE: email-automation-backend/src/modules/tracking/tracking.routes.ts

import { Router } from "express";
import { trackOpen, downloadAttachment } from "./tracking.controller";

const router = Router();

// 1. Standard Pixel Tracking
router.get("/open/:emailId", trackOpen);

// 2. Smart Attachment Tracking (The new route)
router.get("/download/:emailId", downloadAttachment);

export default router;