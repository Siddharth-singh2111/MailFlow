import { Response } from "express";
import { AuthRequest } from "../auth/auth.middleware";
import { createCampaign, getUserCampaigns } from "./campaign.service";
import fs from "fs";
import { parse } from "csv-parse";
import prisma from "../../config/db";
import { sendCampaignEmail } from "../emails/email.service";

// ------------------------------------------------------------------
// 1. Upload CSV & Send Emails
// ------------------------------------------------------------------
export async function uploadRecipientsHandler(req: any, res: any) {
  // Safety Check
  if (!req.file) {
    return res.status(400).json({ message: "No CSV file uploaded" });
  }

  const campaignId = req.params.id as string;
  const filePath = req.file.path;

  // 1️⃣ Fetch campaign from DB
  const campaign = await prisma.campaign.findUnique({
    where: { id: campaignId },
    include: { followUp: true },
  });

  if (!campaign) {
    fs.unlinkSync(filePath);
    return res.status(404).json({ message: "Campaign not found" });
  }

  const recipients: string[] = [];

  // Parse CSV
  fs.createReadStream(filePath)
    .pipe(parse({ columns: true, trim: true }))
    .on("data", (row) => {
      // Robustly find the email column (case-insensitive)
      const email = row.email || row.Email || row.EMAIL;

      if (email && typeof email === "string" && email.includes("@")) {
        recipients.push(email.trim());
      }
    })
    .on("end", async () => {
      try {
        // 2️⃣ Send emails using campaign data
        for (const recipientEmail of recipients) {
          await sendCampaignEmail(
            campaign.id,
            recipientEmail,
            campaign.subject,
            campaign.emailHtml,
            campaign.followUp
              ? {
                  enabled: campaign.followUp.enabled,
                  delayHours: campaign.followUp.delayHours,
                  // 👇 FIX: This line was missing causing the error TS2345
                  followUpHtml: campaign.followUp.followUpHtml, 
                }
              : undefined
          );
        }

        // 3️⃣ Auto-update status to SENT
        await prisma.campaign.update({
          where: { id: campaign.id },
          data: { status: "SENT" },
        });

        fs.unlinkSync(filePath);

        return res.json({
          message: "Emails queued successfully",
          count: recipients.length,
        });
      } catch (err) {
        console.error(err);
        fs.unlinkSync(filePath);
        return res.status(500).json({
          message: "Failed to send campaign emails",
        });
      }
    });
}

// ------------------------------------------------------------------
// 2. Create Campaign (Handles Multipart Form Data)
// ------------------------------------------------------------------
export async function createCampaignHandler(req: any, res: Response) {
  try {
    const user = req.user;
    if (!user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // Multer puts the file in req.file, and text fields in req.body
    const { name, subject, senderEmail, emailHtml, followUp } = req.body;
    const attachmentPath = req.file ? req.file.path : null;

    if (!name || !subject || !senderEmail || !emailHtml) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // PARSE FOLLOW-UP: When sending FormData, objects come as JSON strings.
    let parsedFollowUp;
    if (followUp) {
      try {
        parsedFollowUp = typeof followUp === "string" ? JSON.parse(followUp) : followUp;
      } catch (e) {
        console.error("Error parsing followUp JSON", e);
        parsedFollowUp = undefined;
      }
    }

    const campaign = await createCampaign({
      userId: user.userId,
      name,
      subject,
      senderEmail,
      emailHtml,
      followUp: parsedFollowUp,
      attachmentPath,
    });

    return res.status(201).json(campaign);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Campaign creation failed" });
  }
}

// ------------------------------------------------------------------
// 3. Get All Campaigns for Dashboard
// ------------------------------------------------------------------
export async function getCampaignsHandler(req: AuthRequest, res: Response) {
  try {
    const user = req.user;
    if (!user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const campaigns = await getUserCampaigns(user.userId);
    return res.json(campaigns);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Failed to fetch campaigns" });
  }
}

// ------------------------------------------------------------------
// 4. Update Campaign Status (Manual Toggle)
// ------------------------------------------------------------------
export async function updateCampaignStatusHandler(req: AuthRequest, res: Response) {
  try {
    const id = req.params.id as string;
    const status = req.body.status as string; 

    if (!status) {
      return res.status(400).json({ message: "Status is required" });
    }

    const campaign = await prisma.campaign.update({
      where: { id },
      data: { status },
    });

    return res.json(campaign);
  } catch (err) {
    console.error("Update Status Error:", err);
    return res.status(500).json({ message: "Failed to update status" });
  }
}
// ------------------------------------------------------------------
// 5. Get SINGLE Campaign (Fixes the 404 on Dashboard Load)
// ------------------------------------------------------------------
export async function getCampaignHandler(req: AuthRequest, res: Response) {
  try {
    const campaignId = req.params.id as string;
    
    const campaign = await prisma.campaign.findUnique({
      where: { id: campaignId },
    });

    if (!campaign) {
      return res.status(404).json({ message: "Campaign not found" });
    }

    return res.json(campaign);
  } catch (err) {
    console.error("Get Campaign Error:", err);
    return res.status(500).json({ message: "Failed to fetch campaign" });
  }
}