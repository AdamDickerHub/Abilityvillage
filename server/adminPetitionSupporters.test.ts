import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = resolve(import.meta.dirname, "..");
const page = readFileSync(resolve(root, "client/src/pages/AdminPetitionSupporters.tsx"), "utf8");
const app = readFileSync(resolve(root, "client/src/App.tsx"), "utf8");
const adminDashboard = readFileSync(resolve(root, "client/src/pages/AdminDashboard.tsx"), "utf8");
const editorCampaign = readFileSync(resolve(root, "client/src/pages/EditorDentalAccessCampaign.tsx"), "utf8");
const router = readFileSync(resolve(root, "server/routers/dentalAccess.ts"), "utf8");

describe("administrator petition supporter list", () => {
  it("registers an administrator route that is discoverable from the dashboard", () => {
    expect(app).toContain('path="/admin/petition-supporters"');
    expect(adminDashboard).toContain('href="/admin/petition-supporters"');
    expect(adminDashboard).toContain("Dental Petition Supporters");
    expect(adminDashboard).toContain("Petition supporters");
  });

  it("provides a private, searchable, paginated admin workspace instead of a public supporter directory", () => {
    expect(page).toContain("Administrator access required");
    expect(page).toContain("Dental Petition Supporters");
    expect(page).toContain("Search supporter name, email, country, or state");
    expect(page).toContain("Private information:");
    expect(page).toContain("Previous");
    expect(page).toContain("Next");
    expect(page).toContain("email hash");
    expect(page).not.toContain("editorListSignatures");
  });

  it("uses an admin-only API that returns only necessary signer fields and omits email hashes", () => {
    expect(router).toContain("adminListSignatures: adminProcedure");
    expect(router).toContain("pageSize: z.number().int().min(10).max(100)");
    expect(router).toContain("like(dentalPetitionSignatures.fullName");
    expect(router).toContain("like(dentalPetitionSignatures.email");
    expect(router).toContain("email: dentalPetitionSignatures.email");
    const adminListSource = router.slice(router.indexOf("adminListSignatures:"), router.indexOf("editorListStories:"));
    expect(adminListSource).not.toContain("emailHash:");
  });

  it("keeps signer names, emails, locations, and list endpoints out of the editor campaign workspace", () => {
    expect(editorCampaign).toContain("Supporter details stay in the administrator workspace.");
    expect(editorCampaign).toContain('href="/admin/petition-supporters"');
    expect(editorCampaign).not.toContain("editorListSignatures");
    expect(editorCampaign).not.toContain("signature.fullName");
    expect(editorCampaign).not.toContain("signature.email");
    expect(router).not.toContain("editorListSignatures:");
  });
});
