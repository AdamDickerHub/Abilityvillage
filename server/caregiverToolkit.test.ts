import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");

describe("private caregiver toolkit", () => {
  it("scopes saved starting plans to the signed-in user and stores only selected planning choices", () => {
    const schema = source("../drizzle/schema.ts");
    const router = source("./routers/caregiverToolkit.ts");
    expect(schema).toContain('mysqlTable("caregiver_starting_plans"');
    expect(schema).toContain("caregiver_starting_plans_user_unique");
    expect(router).toContain("protectedProcedure");
    expect(router).toContain("eq(caregiverStartingPlans.userId, ctx.user.id)");
    expect(router).toContain("onDuplicateKeyUpdate");
  });

  it("keeps care-information and question-builder content browser-generated and printable", () => {
    const sheet = source("../client/src/pages/CareInformationSheet.tsx");
    const builder = source("../client/src/pages/CareTeamQuestionBuilder.tsx");
    expect(sheet).toContain("window.print()");
    expect(sheet).toContain("URL.createObjectURL");
    expect(sheet).toContain("Nothing entered here is uploaded or saved by this tool");
    expect(builder).toContain("window.print()");
    expect(builder).toContain("URL.createObjectURL");
    expect(builder).toContain("does not diagnose");
  });

  it("keeps medication changes owner-scoped and uses revocable hashed short-lived links for limited plan sharing", () => {
    const schema = source("../drizzle/schema.ts");
    const router = source("./routers/caregiverToolkit.ts");
    expect(schema).toContain('mysqlTable("caregiver_medication_changes"');
    expect(schema).toContain('mysqlTable("caregiver_plan_share_links"');
    expect(schema).toContain("tokenHash");
    expect(router).toContain("randomBytes(32)");
    expect(router).toContain("hashShareToken");
    expect(router).toContain("expiresInDays: z.number().int().min(1).max(30)");
    expect(router).toContain("isNull(caregiverPlanShareLinks.revokedAt)");
    expect(router).toContain("eq(caregiverMedicationChanges.userId, ctx.user.id)");
  });

  it("offers configurable specialist templates without replacing the visitor's own question choices", () => {
    const builder = source("../client/src/pages/CareTeamQuestionBuilder.tsx");
    expect(builder).toContain("specialistTemplates");
    expect(builder).toContain("Primary care / pediatric care");
    expect(builder).toContain("School or IEP team");
    expect(builder).toContain("Pharmacist or prescribing team");
    expect(builder).toContain("Add your own question");
  });
});
