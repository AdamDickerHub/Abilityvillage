import { afterEach, describe, expect, it, vi } from "vitest";
import { loadBrandArtworkData } from "./brandAuthorizationArtwork";
import { BRAND_ASSETS } from "../shared/brandAuthorization";
afterEach(()=>vi.unstubAllGlobals());
describe("controlled original artwork",()=>{
  it("uses only fixed original catalog sources and serves encoded image bytes",async()=>{
    const fetcher=vi.fn(async(url: URL)=>{expect(String(url)).toBe("https://abilityvillage.com/manus-storage/ability-village-emblem-600_8e499045.webp");return new Response(new Uint8Array([87,69,66,80]),{headers:{"content-type":"image/webp","content-length":"4"}});});
    vi.stubGlobal("fetch",fetcher); const data=await loadBrandArtworkData("logo");expect(data).toBe("data:image/webp;base64,V0VCUA==");expect(await loadBrandArtworkData("logo")).toBe(data);expect(fetcher).toHaveBeenCalledTimes(1);
  });
  it("never fetches unapproved names or held Seal artwork",async()=>{
    const fetcher=vi.fn();vi.stubGlobal("fetch",fetcher);
    await expect(loadBrandArtworkData("https://malicious.example/image")).rejects.toThrow();await expect(loadBrandArtworkData("seal")).rejects.toThrow();expect(fetcher).not.toHaveBeenCalled();
  });
  it("rejects nonimage source responses instead of emitting arbitrary SVG/HTML",async()=>{
    vi.stubGlobal("fetch",vi.fn(async()=>new Response("<svg onload='alert(1)'></svg>",{headers:{"content-type":"image/svg+xml"}})));
    await expect(loadBrandArtworkData("ollie")).rejects.toThrow(/Unsupported/);
  });
  it("rejects oversized and failed assets, with retry after a failed cached promise",async()=>{
    const key=BRAND_ASSETS.find(asset=>asset.kind==="hub_badge")!.key;
    const fetcher=vi.fn().mockResolvedValueOnce(new Response("fail",{status:503})).mockResolvedValueOnce(new Response("too big",{headers:{"content-type":"image/png","content-length":String(3*1024*1024)}}));vi.stubGlobal("fetch",fetcher);
    await expect(loadBrandArtworkData(key)).rejects.toThrow(/unavailable/);await expect(loadBrandArtworkData(key)).rejects.toThrow(/limit/);expect(fetcher).toHaveBeenCalledTimes(2);
  });
});
