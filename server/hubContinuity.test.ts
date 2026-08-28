import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");

describe("hub continuity", () => {
  it("keeps the detected location notice out of phone hub heroes while retaining accessible feedback", () => {
    const toast = read("../client/src/components/GeoDetectionToast.tsx");
    expect(toast).toContain('className="hidden"');
    expect(toast).toContain('role="status"');
    expect(toast).toContain("location selector in the site header");
  });

  it("provides signed-in account continuity links without rendering caregiver data publicly", () => {
    const account = read("../client/src/pages/Account.tsx");
    expect(account).toContain("Resume where you left off");
    expect(account).toContain("caregiverToolkit.getStartingPlan.useQuery");
    expect(account).toContain("caregiverToolkit.listMedicationChanges.useQuery");
    expect(account).toContain("Your caregiver choices and medication entries stay private to this account");
  });
});
