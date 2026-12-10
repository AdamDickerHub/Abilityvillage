import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";
import { HOME_HERO_IMAGE_CHOICES } from "../client/src/data/homeHeroImages";

const TINY_PNG = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScL5+wAAAABJRU5ErkJggg==";

function editorContext(): TrpcContext {
  return {
    user: { id: 8430001, openId: "editor-integration-check", email: "philvetrano13.1@gmail.com", name: "Phil Vetrano", loginMethod: "manus", role: "editor", createdAt: new Date(), updatedAt: new Date(), lastSignedIn: new Date() },
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: () => undefined } as TrpcContext["res"],
  };
}

describe("editor workspace integration", () => {
  it("includes Justin Gonyea as an accessible selectable homepage hero option", () => {
    expect(HOME_HERO_IMAGE_CHOICES).toContainEqual(expect.objectContaining({
      label: "Justin Gonyea · Bocce athlete",
      value: "/manus-storage/justin-gonyea-bocce-hero_71b3d42f.jpeg",
      alt: "Justin Gonyea standing outdoors in a blue polo shirt with a red-ribbon medal",
      objectPosition: "50% top",
      transform: "translateX(7%) scale(1.23)",
    }));
  });

  // Live integration: writes to the real database and Vercel Blob storage, so it only runs when both are configured.
  it.skipIf(!process.env.DATABASE_URL || !process.env.BLOB_READ_WRITE_TOKEN)("uploads an image, saves a live content block, and exposes the update publicly", async () => {
    const caller = appRouter.createCaller(editorContext());
    const blocks = await caller.siteContent.getAll();
    const heroImage = blocks.find(block => block.contentKey === "home.hero.image");
    expect(heroImage).toBeDefined();

    const upload = await caller.siteContent.uploadImage({ filename: "editor-check.png", mimeType: "image/png", base64Data: TINY_PNG });
    expect(upload.url).toBeTruthy();

    await caller.siteContent.update({ contentKey: heroImage!.contentKey, value: upload.url });
    const publicBlocks = await caller.siteContent.getPublic({ page: "home" });
    const publicHero = publicBlocks.find(block => block.contentKey === heroImage!.contentKey);
    expect(publicHero?.value).toBe(upload.url);

    await caller.siteContent.update({ contentKey: heroImage!.contentKey, value: heroImage!.value });
    const restored = await caller.siteContent.getPublic({ page: "home" });
    expect(restored.find(block => block.contentKey === heroImage!.contentKey)?.value).toBe(heroImage!.value);
  });
});
