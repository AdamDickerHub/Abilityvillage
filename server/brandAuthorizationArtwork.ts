import { BRAND_ORIGIN, getBrandAsset } from "../shared/brandAuthorization";

/** Only source-backed existing catalog artwork is fetched. No visitor URL is fetched. */
const cache = new Map<string, Promise<string>>();
const MAX_ART_BYTES = 2 * 1024 * 1024;
export async function loadBrandArtworkData(key: string): Promise<string> {
  const asset = getBrandAsset(key);
  if (!asset?.available || !asset.src?.startsWith("/manus-storage/")) throw new Error("Artwork is not available.");
  const previous = cache.get(key);
  if (previous) return previous;
  if (cache.size >= 96) cache.delete(cache.keys().next().value!);
  const pending = (async () => {
    const response = await fetch(new URL(asset.src!, BRAND_ORIGIN), { signal: AbortSignal.timeout(6000), redirect: "follow" });
    if (!response.ok) throw new Error("Original artwork is temporarily unavailable.");
    const mime = response.headers.get("content-type")?.split(";", 1)[0];
    if (!mime || !["image/webp", "image/png", "image/jpeg"].includes(mime)) throw new Error("Unsupported original artwork type.");
    const length = Number(response.headers.get("content-length") || "0");
    if (length > MAX_ART_BYTES) throw new Error("Original artwork exceeds its display limit.");
    const reader = response.body?.getReader();
    if (!reader) throw new Error("Original artwork is empty.");
    let size = 0;
    const chunks: Uint8Array[] = [];
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size > MAX_ART_BYTES) { await reader.cancel(); throw new Error("Original artwork exceeds its display limit."); }
        chunks.push(value);
      }
    } finally { reader.releaseLock(); }
    if (!size) throw new Error("Original artwork is empty.");
    return `data:${mime};base64,${Buffer.concat(chunks).toString("base64")}`;
  })();
  cache.set(key, pending);
  try { return await pending; } catch (error) { cache.delete(key); throw error; }
}
