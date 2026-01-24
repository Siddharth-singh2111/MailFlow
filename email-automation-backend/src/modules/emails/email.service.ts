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

  console.log("[EMAIL] Creating email record:", emailId);

  // 1. Create Email DB record
  await prisma.email.create({
    data: {
      id: emailId,
      campaignId,
      recipientEmail,
      sentAt: new Date(),
    },
  });

  // 2. Inject tracking pixel
  // FIX 1: Remove style="display:none". 
  // 1x1 size is sufficient to be invisible to the user but visible to the browser.
  const trackingPixel = `
    <img src="${process.env.BACKEND_URL}/track/open/${emailId}"
         width="1"
         height="1"
         alt=""
    />
  `;

  // FIX 2: Smart Injection
  // If the HTML has a closing body tag, inject the pixel before it.
  // Otherwise, append it (for simple text/html fragments).
  let finalHtml;
  if (html.includes("</body>")) {
    finalHtml = html.replace("</body>", `${trackingPixel}</body>`);
  } else {
    finalHtml = html + trackingPixel;
  }

  console.log("[EMAIL] Sending initial email to:", recipientEmail);

  // 3. Send initial email
  await mailer.sendMail({
    from: `"MailFlow" <${process.env.SMTP_USER}>`,
    to: recipientEmail,
    subject,
    html: finalHtml,
  });

  // 4. Schedule follow-up if enabled
  if (followUp && followUp.enabled) {
    const delayMs = Math.floor(followUp.delayHours * 60 * 60 * 1000);

    console.log(
      `[FOLLOW-UP] Scheduling follow-up for emailId=${emailId} in ${delayMs} ms`
    );

    await scheduleFollowUp(emailId, delayMs);
  }

  console.log("[EMAIL] Initial email flow completed:", emailId);
}

export async function scheduleFollowUp(emailId: string, delayMs: number) {
  await followUpQueue.add(
    "send-follow-up",
    { emailId },
    { delay: delayMs }
  );

  console.log(
    `[QUEUE] Follow-up job added for emailId=${emailId}, delay=${delayMs}ms`
  );
}