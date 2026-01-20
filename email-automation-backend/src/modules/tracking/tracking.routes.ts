import { Router } from "express";
import { trackOpen } from "./tracking.controller";

const router = Router();

router.get("/open/:emailId", trackOpen);

export default router;
