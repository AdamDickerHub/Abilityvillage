import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { HUB_ARCHITECTURE } from "../shared/hubArchitecture";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

const root = process.cwd();
const checklist = readFileSync(resolve(root, "client/src/components/HubProgressChecklist.tsx"), "utf8");
const pathways = readFileSync(resolve(root, "client/src/components/HubTaskPathways.tsx"), "utf8");
const supplementalContent = readFileSync(resolve(root, "client/src/components/HubSupplementalContent.tsx"), "utf8");
const insightsRouter = readFileSync(resolve(root, "server/routers/hubTaskInsights.ts"), "utf8");
const schema = readFileSync(resolve(root, "drizzle/schema.ts"), "utf8");
const dashboard = readFileSync(resolve(root, "client/src/pages/AdminHubTaskInsights.tsx"), "utf8");
const app = readFileSync(resolve(root, "client/src/App.tsx"), "utf8");
const adminDashboard = readFileSync(resolve(root, "client/src/pages/AdminDashboard.tsx"), "utf8");

function userContext(role: "user" | "admin"): TrpcContext {
  return {
    user: {
      id: 1,
      openId: "hub-insights-test-user",
      name: "Test user",
      email: "test@example.com",
      loginMethod: "test",
      role,
      createdAt: new Date(),
      updatedAt: new Date(),
      lastSignedIn: new Date(),
    },
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("hub progress checklists and aggregate task insights", () => {
  it("drives every hub checklist from the three canonical task labels", () => {
    expect(HUB_ARCHITECTURE).toHaveLength(16);
    for (const hub of HUB_ARCHITECTURE) {
      expect(hub.topics).toHaveLength(3);
      expect(hub.topics.map((topic) => topic.label)).toHaveLength(3);
    }
    expect(checklist).toContain("hub.topics.map");
    expect(supplementalContent).toContain("<HubProgressChecklist hub={hub} />");
  });

  it("keeps checklist progress only on the current device", () => {
    expect(checklist).toContain('const STORAGE_PREFIX = "ability-village:hub-progress:"');
    expect(checklist).toContain("window.localStorage");
    expect(checklist).toContain("useEffect");
    expect(checklist).toContain("Clear choices");
    expect(checklist).toContain("Saved only in this browser on this device");
    expect(checklist).not.toMatch(/trpc\.|fetch\(|axios|userId|user_id|email:/);
  });

  it("records only validated aggregate task-card clicks with session-only de-duplication", () => {
    expect(pathways).toContain("trpc.hubTaskInsights.record.useMutation");
    expect(pathways).toContain("window.sessionStorage");
    expect(pathways).toContain("hub-task-click");
    expect(insightsRouter).toContain("HUB_ARCHITECTURE_BY_ID");
    expect(insightsRouter).toContain("getValidatedTask");
    expect(insightsRouter).toContain('action: "task_card_click"');
    expect(insightsRouter).toContain("taskPosition: taskPositionInput");
    expect(insightsRouter).not.toMatch(/userId|email|ipAddress|sessionId|browserId|referrer/i);
  });

  it("rejects invalid public hub-task inputs before any aggregate event can be written", async () => {
    const caller = appRouter.createCaller(userContext("user"));
    await expect(caller.hubTaskInsights.record({ hubId: "unknown-hub", taskPosition: 1 })).rejects.toMatchObject({ code: "BAD_REQUEST" });
    await expect(caller.hubTaskInsights.record({ hubId: "parents", taskPosition: 4 })).rejects.toMatchObject({ code: "BAD_REQUEST" });
  });

  it("restricts aggregate reporting to administrators", async () => {
    const caller = appRouter.createCaller(userContext("user"));
    await expect(caller.hubTaskInsights.adminSummary()).rejects.toMatchObject({ code: "FORBIDDEN" });
  });

  it("stores only aggregate fields and provides a protected visual report", () => {
    const eventTable = schema.slice(schema.indexOf("hub_task_pathway_events"), schema.indexOf("export type HubTaskPathwayEvent"));
    expect(eventTable).toContain("hub_id");
    expect(eventTable).toContain("task_position");
    expect(eventTable).toContain("action");
    expect(eventTable).toContain("created_at");
    expect(eventTable).not.toMatch(/user_id|email|ip_address|session_id|browser_id|referrer/i);
    expect(dashboard).toContain("Aggregate and privacy-minimized");
    expect(dashboard).toContain("RankedBar");
    expect(dashboard).toContain("noindex");
    expect(app).toContain('<Route path="/admin/hub-task-insights" component={AdminHubTaskInsights} />');
    expect(adminDashboard).toContain('href="/admin/hub-task-insights"');
  });
});
