import prisma from "../../config/db";
import { mailer } from "../../config/mailer";
import { v4 as uuidv4 } from "uuid";
import { followUpQueue } from "../followups/followup.queue";

interface FollowUpConfig {
  enabled: boolean;
  delayHours: number;
}

export async function sendCampaignEmail(
  campaignId: string,
  recipientEmail: string,
  subject: string,
  html: string,
  followUp?: FollowUpConfig
) {
  const emailId = uuidv4();

  // 1. Create Email DB record first
  await prisma.email.create({
    data: {
      id: emailId,
      campaignId,
      recipientEmail,
      sentAt: new Date(),
    },
  });

  // 2. Inject tracking pixel
  const trackingPixel = `
    <img src="http://localhost:8080/track/open/${emailId}"
         width="1" height="1" style="display:none" />
  `;

  const finalHtml = html + trackingPixel;

  // 3. Send email
  await mailer.sendMail({
    from: '"MailFlow" <noreply@mailflow.com>',
    to: recipientEmail,
    subject,
    html: finalHtml,
  });

  // 4. Schedule follow-up if enabled
  if (followUp && followUp.enabled) {
    await scheduleFollowUp(emailId, followUp.delayHours);
  }
}

export async function scheduleFollowUp(
  emailId: string,
  delayHours: number
) {
  await followUpQueue.add(
    "send-follow-up",
    { emailId },
    { delay: delayHours * 60 * 60 * 1000 }
  );
}
