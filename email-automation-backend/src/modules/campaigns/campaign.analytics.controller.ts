import { Request, Response } from "express";
import { getCampaignAnalytics } from "./campaign.analytics.service";

export async function getCampaignAnalyticsHandler(
  req: Request,
  res: Response
) {
  try {
    const campaignId = req.params.id as string;

    const analytics = await getCampaignAnalytics(campaignId);

    return res.json(analytics);
  } catch (err) {
    console.error("ANALYTICS ERROR:", err);
    return res.status(500).json({
      message: "Failed to fetch campaign analytics",
    });
  }
}
