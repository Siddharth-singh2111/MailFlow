import { Response } from "express";
import { AuthRequest } from "../auth/auth.middleware";
import { createCampaign } from "./campaign.service";
import fs from "fs";
import { parse } from "csv-parse";
import { sendCampaignEmail } from "../emails/email.service";

export async function uploadRecipientsHandler(req: any, res: any) {
  const campaignId = req.params.id;
  const filePath = req.file.path;

  const recipients: string[] = [];

  fs.createReadStream(filePath)
   .pipe(parse({ columns: true, trim: true }))
.on("data", (row) => {
  const email = row.email || row.Email || row.EMAIL;

  if (
    email &&
    typeof email === "string" &&
    email.includes("@")
  ) {
    recipients.push(email.trim());
  }
})
    .on("end", async () => {
      for (const email of recipients) {
        await sendCampaignEmail(
          campaignId,
          email,
          req.body.subject,
          req.body.emailHtml,
          {
            enabled: true,
            delayHours: 1 / 60, // test delay
          }
        );
      }

      fs.unlinkSync(filePath);

      res.json({
        message: "Emails queued successfully",
        count: recipients.length,
      });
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
