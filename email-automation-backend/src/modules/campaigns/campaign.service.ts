import prisma from "../../config/db";

interface CreateCampaignInput {
  userId: string;
  name: string;
  subject: string;
  senderEmail: string;
  emailHtml: string;
  followUp?: {
    enabled: boolean;
    delayHours: number;
    followUpHtml: string;
  };
}

export async function createCampaign(data: CreateCampaignInput) {
  const campaign = await prisma.campaign.create({
    data: {
      userId: data.userId,
      name: data.name,
      subject: data.subject,
      senderEmail: data.senderEmail,
      emailHtml: data.emailHtml,
      status: "DRAFT",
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
export async function getUserCampaigns(userId: string) {
  return await prisma.campaign.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    include: {
      _count: {
        select: { emails: true }, // Optional: Get total emails count per campaign
      },
    },
  });
}
