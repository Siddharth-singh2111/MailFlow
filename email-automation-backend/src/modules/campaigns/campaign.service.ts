// FILE: src/modules/campaigns/campaign.service.ts

import prisma from "../../config/db";

// Interface Definition
interface CreateCampaignInput {
  userId: string;
  name: string;
  subject: string;
  senderEmail: string;
  emailHtml: string;
  attachmentPath?: string | null; // <--- Included for file uploads
  followUp?: {
    enabled: boolean;
    delayHours: number;
    followUpHtml: string;
  };
}

// ------------------------------------------------------------------
// 1. Create Campaign
// ------------------------------------------------------------------
export async function createCampaign(data: CreateCampaignInput) {
  const campaign = await prisma.campaign.create({
    data: {
      userId: data.userId,
      name: data.name,
      subject: data.subject,
      senderEmail: data.senderEmail,
      emailHtml: data.emailHtml,
      status: "DRAFT",
      
      // Pass the attachment path to Prisma
      attachmentPath: data.attachmentPath, 

      followUp: data.followUp
        ? {
            create: {
              enabled: data.followUp.enabled,
              delayHours: data.followUp.delayHours,
              followUpHtml: data.followUp.followUpHtml,
            },
          }
        : undefined,
    },
  });

  return campaign;
}

// ------------------------------------------------------------------
// 2. Get User Campaigns
// ------------------------------------------------------------------
export async function getUserCampaigns(userId: string) {
  return await prisma.campaign.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    include: {
      _count: {
        select: { emails: true },
      },
    },
  });
}