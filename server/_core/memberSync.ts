import type { User } from "../../drizzle/schema";

// Reports Ability Village members to the U-Suite hub (POST /api/member-sync).
// The per-site MEMBER_SYNC_KEY decides the site. No-op without the key.

export type HubMember = {
  user_ref: string;
  email: string | null;
  name: string | null;
  plan: string;
  plan_status: string;
  role: string;
  account: string;
  stripe_customer_id: string | null;
  joined_at: string | null;
  last_seen_at: string | null;
  deleted: boolean;
};

const iso = (value: unknown) => (value instanceof Date ? value.toISOString() : typeof value === "string" ? value : null);

export function memberFromUser(user: Pick<User, "openId" | "email" | "name" | "role" | "createdAt" | "lastSignedIn">): HubMember {
  return {
    user_ref: user.openId,
    email: user.email ? user.email.toLowerCase() : null,
    name: user.name ?? null,
    plan: "free",
    plan_status: "active",
    role: user.role,
    account: "member",
    stripe_customer_id: null,
    joined_at: iso(user.createdAt),
    last_seen_at: iso(user.lastSignedIn),
    deleted: false,
  };
}

export async function syncMembers(members: HubMember[]): Promise<{ sent: number }> {
  const key = process.env.MEMBER_SYNC_KEY;
  if (!key || members.length === 0) return { sent: 0 };
  let sent = 0;
  for (let i = 0; i < members.length; i += 1000) {
    const batch = members.slice(i, i + 1000).filter(m => m.email);
    if (!batch.length) continue;
    const response = await fetch("https://u-suite.app/api/member-sync", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-sync-key": key },
      body: JSON.stringify({ members: batch }),
      signal: AbortSignal.timeout(20_000),
    });
    if (!response.ok) throw new Error(`member-sync ${response.status}`);
    sent += batch.length;
  }
  return { sent };
}
