import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = resolve(import.meta.dirname, "..");
const read = (path: string) => readFileSync(resolve(root, path), "utf8");

const page = read("client/src/pages/AcrossTheMiles.tsx");
const app = read("client/src/App.tsx");
const magazine = read("client/src/pages/AbilityVillageMagazine.tsx");
const intakeRouter = read("server/routers/magazineEditorialIntake.ts");

const publicSurfaceTerms = [
  "<form",
  "<input",
  "<textarea",
  "<select",
  "type=\"file\"",
  "trpc.",
  "magazineEditorialIntake",
  "/editors/magazine-intake",
  "drive.google.com",
  "docs.google.com/forms",
  "mailto:",
];

describe("Across the Miles held public page", () => {
  it("registers a direct public Magazine path and preserves discovery from the Magazine roadmap", () => {
    expect(app).toContain('const AcrossTheMiles = lazy(() => import("./pages/AcrossTheMiles"));');
    expect(app).toContain('<Route path="/magazine/across-the-miles" component={AcrossTheMiles} />');
    expect(magazine).toContain('href: "/magazine/across-the-miles"');
    expect(magazine).toContain("Explore Across the Miles");
  });

  it("uses the approved holiday identity and gives the page a single accessible title", () => {
    expect(page).toContain('const HERO_IMAGE = "/manus-storage/across-the-miles-holiday-hero_080cd43b.jpg"');
    expect(page).toContain('const VETERANS_TRANSITIONS_BADGE = "/manus-storage/veterans-supporter-artwork_a6d865a5.png"');
    expect(page).toContain('alt="Ability Village Veterans & Transitions Hub supporter badge"');
    expect(page).toContain("Across the Miles");
    expect(page.match(/<h1/g)).toHaveLength(1);
    expect(page).toContain('data-testid="across-the-miles-held-submissions"');
  });

  it("is transparent that collection is unavailable and does not expose a workaround", () => {
    expect(page).toContain("This area is not open for messages or uploads yet.");
    expect(page).toContain("Not accepting submissions yet");
    expect(page).toContain("This information-only preview does not collect a message, contact details, or attachments.");
    expect(page).toContain("No files can be selected or sent from this page today.");
    for (const term of publicSurfaceTerms) expect(page).not.toContain(term);
  });

  it("retains the existing editor-only Magazine intake boundary", () => {
    expect(intakeRouter).toContain("const editorProcedure = protectedProcedure.use");
    expect(intakeRouter).not.toContain("publicProcedure");
    expect(intakeRouter).not.toContain("upload");
  });

  it("explains guardian, OPSEC, editorial, and crisis boundaries without soliciting sensitive content", () => {
    expect(page).toContain("Active-duty OPSEC");
    expect(page).toContain("A parent or legal guardian must submit");
    expect(page).toContain("Nothing is published automatically.");
    expect(page).toContain('href="/crisis-support"');
    expect(page).toContain("not a public social feed or a private-message service");
  });
});
