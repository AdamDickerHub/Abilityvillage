// File storage on Vercel Blob (replaces the Manus Forge S3 proxy).
// Files keep their historical key and are stored at `manus-storage/<key>` so
// every existing `/manus-storage/<key>` link keeps working through the
// redirect in server/_core/storageProxy.ts.
import { head, put } from "@vercel/blob";

const PREFIX = "manus-storage/";

function normalizeKey(relKey: string): string {
  return relKey.replace(/^\/+/, "").replace(/^manus-storage\//, "");
}

function appendHashSuffix(relKey: string): string {
  const hash = crypto.randomUUID().replace(/-/g, "").slice(0, 8);
  const lastDot = relKey.lastIndexOf(".");
  if (lastDot === -1) return `${relKey}_${hash}`;
  return `${relKey.slice(0, lastDot)}_${hash}${relKey.slice(lastDot)}`;
}

function requireToken() {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    throw new Error("Storage config missing: connect a Vercel Blob store (BLOB_READ_WRITE_TOKEN)");
  }
}

/** Public base URL of the Blob store, e.g. https://<id>.public.blob.vercel-storage.com */
export function blobBaseUrl(): string | null {
  const explicit = process.env.BLOB_PUBLIC_BASE_URL?.replace(/\/+$/, "");
  if (explicit) return explicit;
  // Token format: vercel_blob_rw_<storeId>_<secret>
  const match = /^vercel_blob_rw_([a-z0-9]+)_/i.exec(process.env.BLOB_READ_WRITE_TOKEN ?? "");
  return match ? `https://${match[1].toLowerCase()}.public.blob.vercel-storage.com` : null;
}

/** Direct public URL of a stored key (no existence check). */
export function blobUrlForKey(relKey: string): string | null {
  const base = blobBaseUrl();
  if (!base) return null;
  const key = normalizeKey(relKey);
  return `${base}/${PREFIX}${key.split("/").map(encodeURIComponent).join("/")}`;
}

/** Stores a file under its exact key (used by the migration copy). */
export async function storagePutExact(
  relKey: string,
  data: Buffer | Uint8Array | string | Blob | ReadableStream,
  contentType = "application/octet-stream",
): Promise<{ key: string; url: string }> {
  requireToken();
  const key = normalizeKey(relKey);
  await put(`${PREFIX}${key}`, data as never, {
    access: "public",
    contentType,
    addRandomSuffix: false,
    allowOverwrite: true,
    cacheControlMaxAge: 60 * 60 * 24 * 365,
  });
  return { key, url: `/manus-storage/${key}` };
}

export async function storagePut(
  relKey: string,
  data: Buffer | Uint8Array | string,
  contentType = "application/octet-stream",
): Promise<{ key: string; url: string }> {
  return storagePutExact(appendHashSuffix(normalizeKey(relKey)), data, contentType);
}

export async function storageGet(relKey: string): Promise<{ key: string; url: string }> {
  const key = normalizeKey(relKey);
  return { key, url: `/manus-storage/${key}` };
}

/** Absolute URL that a server-side fetch (or a third party) can read. */
export async function storageGetSignedUrl(relKey: string): Promise<string> {
  const url = blobUrlForKey(relKey);
  if (!url) throw new Error("Storage config missing: BLOB_READ_WRITE_TOKEN");
  return url;
}

export async function storageExists(relKey: string): Promise<boolean> {
  requireToken();
  try {
    await head(`${PREFIX}${normalizeKey(relKey)}`);
    return true;
  } catch {
    return false;
  }
}
