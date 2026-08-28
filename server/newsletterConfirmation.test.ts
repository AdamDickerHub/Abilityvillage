import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");

describe("newsletter confirmation route", () => {
  it("registers the confirmation destination sent in subscription emails", () => {
    const app = source("../client/src/App.tsx");
    const page = source("../client/src/pages/NewsletterConfirm.tsx");
    const router = source("./routers.ts");
    expect(router).toContain("https://abilityvillage.com/newsletter/confirm?token=${confirmToken}");
    expect(app).toContain('path="/newsletter/confirm" component={NewsletterConfirm}');
    expect(page).toContain("trpc.newsletter.confirm.useMutation");
    expect(page).toContain("You’re subscribed");
  });
});
