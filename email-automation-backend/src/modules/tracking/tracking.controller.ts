import { Request, Response } from "express";
import prisma from "../../config/db";

export async function trackOpen(req: Request, res: Response) {
  const emailId = req.params.emailId as string;

  // Try to update, but don't fail if record doesn't exist
  await prisma.email.updateMany({
    where: { id: emailId },
    data: { openedAt: new Date() },
  });

  // 1x1 transparent GIF
  const pixel = Buffer.from(
    "R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==",
    "base64"
  );

  res.setHeader("Content-Type", "image/gif");
  res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
  res.setHeader("Pragma", "no-cache");
  res.setHeader("Expires", "0");

  res.send(pixel);
}
