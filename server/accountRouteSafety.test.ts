import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();
const read = (relative: string) => readFileSync(resolve(root, relative), "utf8");

describe("account route overlay safety", () => {
  // The former FloatingAskAI overlay (and its hook-order guard) was removed when the
  // site assistant moved to an external chatbot, so only the shared route wrapper remains.
  it("leaves overlay handling in the shared route wrapper and keeps the account route registered", () => {
    const app = read("client/src/App.tsx");
    expect(app).not.toContain("<FloatingAskAI />");
    expect(app).toContain("function SiteOverlays()");
    expect(app).toContain("<SiteOverlays />");
    expect(app).toContain("<Route path=\"/account\" component={AccountPage} />");
  });
});
