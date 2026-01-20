import { Worker } from "bullmq";
import prisma from "../config/db";
import { mailer } from "../config/mailer";
import { redisConnection } from "../config/redis";

new Worker(
  "follow-ups",
  async (job) => {
    const { emailId } = job.data;

    const email = await prisma.email.findUnique({
      where: { id: emailId },
      include: {
        campaign: {
          include: { followUp: true },
        },
      },
    });

    if (!email) return;

    // Skip if already opened or follow-up already sent
    if (email.openedAt || email.followUpSent) return;

    const followUpRule = email.campaign.followUp;
    if (!followUpRule || !followUpRule.enabled) return;

    // Send follow-up email
    await mailer.sendMail({
      to: email.recipientEmail,
      subject: `Re: ${email.campaign.subject}`,
      html: followUpRule.followUpHtml,
    });

    // Mark follow-up as sent
    await prisma.email.update({
      where: { id: emailId },
      data: { followUpSent: true },
    });
  },
  {
    connection: redisConnection,
  }
);

console.log("Follow-up worker running");
