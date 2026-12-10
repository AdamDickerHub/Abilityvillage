/**
 * A page's script files can fail to download (a weak connection, or a tab left
 * open across a deploy, when the old file names are gone). Reload the page once
 * to fetch the current files instead of showing an error; the guard stops loops.
 */
const KEY = "av-chunk-reload-at";

export function isChunkLoadError(error: unknown): boolean {
  const message = String((error as { message?: unknown })?.message ?? error ?? "").toLowerCase();
  return /dynamically imported module|importing a module script failed|loading (css )?chunk|unable to preload css|error loading dynamically/.test(message);
}

/** Reloads once per minute at most. Returns true when a reload was started. */
export function reloadForFreshChunks(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const last = Number(sessionStorage.getItem(KEY) || 0);
    if (Date.now() - last < 60_000) return false;
    sessionStorage.setItem(KEY, String(Date.now()));
  } catch {
    return false;
  }
  window.location.reload();
  return true;
}
