import { beforeEach, describe, expect, it, vi } from "vitest";

const { getDbMock } = vi.hoisted(() => ({ getDbMock: vi.fn() }));

vi.mock("./db", () => ({ getDb: getDbMock }));

import { hubPathwaysRouter } from "./routers/hubPathways";

type StoredSetting = { id: number; settingKey: string; value: string };

function buildSettingsDb(store: Map<string, StoredSetting>) {
  let nextId = 1;
  let lookupCount = 0;
  return {
    select: () => ({
      from: () => ({
        where: () => ({
          limit: async () => {
            lookupCount += 1;
            if (lookupCount <= 2) return [];
            if (lookupCount === 3) {
              const order = store.get("hub_pathway_order.veterans");
              return order ? [{ id: order.id, value: order.value }] : [];
            }
            const recommendations = store.get("hub_pathway_recommendations.veterans");
            return recommendations ? [{ id: recommendations.id, value: recommendations.value }] : [];
          },
        }),
      }),
    }),
    insert: () => ({
      values: async (value: { settingKey: string; value: string }) => {
        store.set(value.settingKey, { id: nextId++, settingKey: value.settingKey, value: value.value });
      },
    }),
    update: () => ({
      set: (value: { value: string }) => ({
        where: async () => {
          const current = [...store.values()][0];
          if (current) store.set(current.settingKey, { ...current, value: value.value });
        },
      }),
    }),
  };
}

describe("hub hero pathway editor persistence", () => {
  beforeEach(() => getDbMock.mockReset());

  it("allows an authorized administrator to persist order and recommendations while rejecting an ordinary visitor", async () => {
    const store = new Map<string, StoredSetting>();
    getDbMock.mockResolvedValue(buildSettingsDb(store));

    const visitor = hubPathwaysRouter.createCaller({ user: { id: 20, role: "user", openId: "visitor" } } as never);
    await expect(visitor.updateOrder({ hubKey: "/veterans", hrefs: ["#transition"] })).rejects.toMatchObject({ code: "FORBIDDEN" });

    const administrator = hubPathwaysRouter.createCaller({ user: { id: 1, role: "admin", openId: "administrator" } } as never);
    await expect(administrator.updateOrder({ hubKey: "/veterans", hrefs: ["#transition", "#state-help"] })).resolves.toEqual({ success: true });
    await expect(administrator.updateRecommendations({ hubKey: "/veterans", hrefs: ["#state-help"] })).resolves.toEqual({ success: true });

    expect([...store.keys()]).toEqual(expect.arrayContaining([
      "hub_pathway_order.veterans",
      "hub_pathway_recommendations.veterans",
    ]));
    await expect(administrator.getOrder({ hubKey: "/veterans" })).resolves.toEqual({
      hrefs: ["#transition", "#state-help"],
      recommendedHrefs: ["#state-help"],
      hasSavedRecommendations: true,
    });
  });
});
