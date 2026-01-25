// FILE: email-automation-backend/src/modules/tracking/tracking.controller.ts

import { Request, Response } from "express";
import prisma from "../../config/db";
import path from "path";
import fs from "fs";

// ------------------------------------------------------------------
// 1. Standard Pixel Tracking (For images auto-loading)
// ------------------------------------------------------------------
export async function trackOpen(req: Request, res: Response) {
  const emailId = req.params.emailId as string;

  try {
    // Try to update, but don't fail if record doesn't exist
    await prisma.email.updateMany({
      where: { id: emailId, openedAt: null }, // Only update if not already opened (optional optimization)
      data: { openedAt: new Date() },
    });
  } catch (err) {
    console.error("Pixel Tracking Error:", err);
  }

  // 1x1 transparent GIF
  const pixel = Buffer.from(
    "R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==",
    "base64"
  );

  res.setHeader("Content-Type", "image/gif");
  res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
  res.setHeader("Pragma", "no-cache");
  res.setHeader("Expires", "0");

  res.send(pixel);
}

// ------------------------------------------------------------------
// 2. Smart Attachment Tracking (The new "Magic Link" logic)
// ------------------------------------------------------------------
export async function downloadAttachment(req: Request, res: Response) {
  const emailId = req.params.emailId as string;

  try {
    // 1. Find the email and its associated campaign to get the file path
    const email = await prisma.email.findUnique({
      where: { id: emailId },
      include: { campaign: true },
    });

    if (!email || !email.campaign.attachmentPath) {
      return res.status(404).send("File not found or link expired.");
    }

    // 2. MARK AS OPENED (The Logic)
    // If they clicked the link, they definitely opened the email.
    if (!email.openedAt) {
      await prisma.email.update({
        where: { id: emailId },
        data: { openedAt: new Date() },
      });
      console.log(`[Smart Track] Email ${emailId} marked as opened via download click.`);
    }

    // 3. Serve the file
    // We resolve the absolute path to be safe
    const filePath = path.resolve(email.campaign.attachmentPath);

    if (fs.existsSync(filePath)) {
      // res.download sends the file and prompts the browser to save it
      res.download(filePath, (err) => {
        if (err) {
            console.error("File download error:", err);
            // Don't send another response if headers are already sent
            if (!res.headersSent) {
                res.status(500).send("Error downloading file.");
            }
        }
      });
    } else {
      res.status(404).send("Attachment file missing from server.");
    }

  } catch (error) {
    console.error("Download Tracking Error:", error);
    res.status(500).send("Internal Server Error");
  }
}