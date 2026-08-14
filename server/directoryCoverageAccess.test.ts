import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

function contextFor(role: "user" | "admin"): TrpcContext {
  return {
    user: {
      id: role === "admin" ? 99001 : 99002,
      openId: `${role}-directory-coverage-test`,
      email: `${role}@example.com`,
      name: role,
      loginMethod: "manus",
      role,
      createdAt: new Date(),
      updatedAt: new Date(),
      lastSignedIn: new Date(),
    },
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: () => undefined } as TrpcContext["res"],
  };
}

describe("directory coverage administration boundaries", () => {
  it("blocks a standard user from coverage statistics, review queues, and listing-type changes", async () => {
    const caller = appRouter.createCaller(contextFor("user"));

    await expect(caller.directory.getPriorityCoverage()).rejects.toMatchObject({ code: "FORBIDDEN" });
    await expect(caller.directory.getClassificationCandidates({ condition: "cerebral-palsy" })).rejects.toMatchObject({ code: "FORBIDDEN" });
    await expect(caller.directory.reclassifyVerifiedListing({
      listingId: 1,
      condition: "Cerebral Palsy",
      reason: "This should never be accepted for a non-administrator account.",
    })).rejects.toMatchObject({ code: "FORBIDDEN" });
  });
});
