import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { logActivity, saveDB } from "@/lib/store";
import type { AchievementItem } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function PUT(req: Request) {
  const admin = requireAdmin(req);
  if (!admin) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const body = (await req.json().catch(() => ({}))) as { achievements?: AchievementItem[] };
  if (!Array.isArray(body.achievements)) {
    return NextResponse.json({ error: "achievements array required" }, { status: 400 });
  }
  saveDB((db) => {
    db.achievements = body.achievements as AchievementItem[];
  });
  logActivity(admin.email, "achievements.update", `${body.achievements.length} achievements`);
  return NextResponse.json({ ok: true });
}
