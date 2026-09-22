import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = "/home/ubuntu/abilityhub";
const read = (relative: string) => readFileSync(resolve(root, relative), "utf8");

describe("account route overlay safety", () => {
  it("keeps the Floating Ask Anything hook sequence stable while routes change", () => {
    const source = read("client/src/components/FloatingAskAI.tsx");
    const hook = source.indexOf("useLayoutEffect(() => {");
    const hiddenRouteReturn = source.indexOf("if (isHiddenRoute) return null;");
    const legacyEarlyReturn = source.indexOf('if (hiddenPaths.includes(location)) return null;');

    expect(source).toContain('const isHiddenRoute = location === "/account" || location.startsWith("/admin");');
    expect(hook).toBeGreaterThan(-1);
    expect(hiddenRouteReturn).toBeGreaterThan(hook);
    expect(legacyEarlyReturn).toBe(-1);
    expect(source).toContain("React #300");
  });

  it("leaves account-specific overlay hiding in the shared route wrapper", () => {
    const app = read("client/src/App.tsx");
    expect(app).toContain("<FloatingAskAI />");
    expect(app).toContain("<Route path=\"/account\" component={AccountPage} />");
  });
});
