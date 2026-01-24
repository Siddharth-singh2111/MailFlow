import { Response } from "express";
import { AuthRequest } from "../auth/auth.middleware";
import { createCampaign } from "./campaign.service";
import { getUserCampaigns } from "./campaign.service";
import fs from "fs";
import { parse } from "csv-parse";
import prisma from "../../config/db";
import { sendCampaignEmail } from "../emails/email.service";

export async function uploadRecipientsHandler(req: any, res: any) {
  const campaignId = req.params.id;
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

  fs.createReadStream(filePath)
    .pipe(parse({ columns: true, trim: true }))
    .on("data", (row) => {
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
                }
              : undefined
          );
        }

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
export async function createCampaignHandler(
  req: AuthRequest,
  res: Response
) {
  try {
    const user = req.user;
    if (!user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const { name, subject, senderEmail, emailHtml, followUp } = req.body;

    if (!name || !subject || !senderEmail || !emailHtml) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const campaign = await createCampaign({
      userId: user.userId,
      name,
      subject,
      senderEmail,
      emailHtml,
      followUp,
    });

    return res.status(201).json(campaign);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Campaign creation failed" });
  }
}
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
