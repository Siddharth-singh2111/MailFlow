import prisma from "../../config/db";

export async function getCampaignAnalytics(campaignId: string) {
  const totalSent = await prisma.email.count({
    where: { campaignId },
  });

  const opened = await prisma.email.count({
    where: {
      campaignId,
      openedAt: { not: null },
    },
  });

  const followUpsSent = await prisma.email.count({
    where: {
      campaignId,
      followUpSent: true,
    },
  });

  const pending = await prisma.email.count({
    where: {
      campaignId,
      openedAt: null,
    },
  });

  const openRate =
    totalSent === 0 ? 0 : Number(((opened / totalSent) * 100).toFixed(2));

  return {
    totalSent,
    opened,
    openRate,
    followUpsSent,
    pending,
  };
}
