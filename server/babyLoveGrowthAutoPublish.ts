import type { Request, Response } from "express";
import { sdk } from "./_core/sdk";
import { syncBabyLoveGrowth } from "./routers/babyLoveGrowth";

export async function babyLoveGrowthAutoPublishHandler(req: Request, res: Response) {
  try {
    const user = await sdk.authenticateRequest(req);
    if (!user.isCron) return res.status(403).json({ error: "cron-only endpoint" });
    const result = await syncBabyLoveGrowth(20);
    return res.json({ ok: true, ...result });
  } catch (error: any) {
    return res.status(500).json({ error: error?.message ?? "BabyLoveGrowth sync failed", timestamp: new Date().toISOString() });
  }
}
