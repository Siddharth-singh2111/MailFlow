import { Response } from "express";
import { AuthRequest } from "../auth/auth.middleware";
import { createCampaign } from "./campaign.service";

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
