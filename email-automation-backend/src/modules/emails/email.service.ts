import nodemailer from "nodemailer";
import prisma from "../../config/db";

// 👇 FIX 1: Define the type locally (No need to import from missing file)
interface FollowUpConfig {
  enabled: boolean;
  delayHours: number;
  followUpHtml: string;
}

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function sendCampaignEmail(
  campaignId: string,
  to: string,
  subject: string,
  html: string,
  followUpConfig?: FollowUpConfig
) {
  // 1. Create the Email Record
  const emailRecord = await prisma.email.create({
    data: {
      campaignId,
      recipientEmail: to,
      status: "SENT",
      // 'id' and 'sentAt' are handled by @default values in Prisma
    },
  });

  // 2. Fetch Campaign details (specifically for the attachment path)
  const campaign = await prisma.campaign.findUnique({
    where: { id: campaignId },
  });

  // 3. Generate Tracking Links
  const backendUrl = process.env.BACKEND_URL || "http://localhost:8080";
  const pixelUrl = `${backendUrl}/track/open/${emailRecord.id}`;
  const downloadUrl = `${backendUrl}/track/download/${emailRecord.id}`;

  // 4. Construct the "Magic Attachment" Button (If file exists)
  let attachmentHtml = "";
  if (campaign?.attachmentPath) {
    attachmentHtml = `
      <br/><br/>
      <div style="margin-top: 20px; padding: 15px; border: 2px dashed #000; background-color: #f0fdf4; text-align: center; font-family: monospace;">
        <p style="margin: 0 0 10px 0; color: #166534; font-weight: bold;">[SECURE_DOCUMENT_ATTACHED]</p>
        <a href="${downloadUrl}" style="background-color: #000; color: #fff; padding: 12px 24px; text-decoration: none; font-weight: bold; display: inline-block; border-radius: 4px;">
          DOWNLOAD_FILE.PDF
        </a>
        <p style="margin-top: 10px; font-size: 10px; color: #666;">
          *Clicking this link confirms receipt of this document.
        </p>
      </div>
    `;
  }

  // 5. Inject Pixel & Attachment into Email Body
  const trackingPixel = `<img src="${pixelUrl}" alt="" width="1" height="1" style="display:none;" />`;
  
  let finalHtml = html;
  if (html.includes("</body>")) {
    finalHtml = html.replace("</body>", `${attachmentHtml}${trackingPixel}</body>`);
  } else {
    finalHtml = html + attachmentHtml + trackingPixel;
  }

  // 6. Send via Nodemailer
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to,
    subject,
    html: finalHtml,
  });

  // 7. Handle Follow-up Scheduling (If enabled)
  if (followUpConfig?.enabled) {
    const sendAt = new Date();
    sendAt.setHours(sendAt.getHours() + followUpConfig.delayHours);

    await prisma.email.update({
      where: { id: emailRecord.id },
      data: {
        followUpSendAt: sendAt, // This requires the Prisma schema update we did earlier
        status: "SCHEDULED", 
      },
    });
  }
}