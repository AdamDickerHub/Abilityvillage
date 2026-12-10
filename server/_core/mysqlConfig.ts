import type { PoolOptions } from "mysql2/promise";

const SYSTEM_SCHEMAS = new Set(["", "sys", "mysql", "information_schema", "performance_schema", "metrics_schema"]);
export const DEFAULT_DATABASE = "abilityvillage";

/** Database name in a mysql:// URL ("" when none is given). */
export function databaseNameOf(url: string): string {
  try {
    return decodeURIComponent(new URL(url).pathname.replace(/^\//, ""));
  } catch {
    return "";
  }
}

/** True when the URL names no usable database (empty or a system schema). */
export function needsDefaultDatabase(url: string) {
  return SYSTEM_SCHEMAS.has(databaseNameOf(url).toLowerCase());
}

// TiDB Cloud (and Manus's TiDB) require TLS. Connection strings copied from the
// TiDB console do not always carry an `ssl` parameter, so add it for TiDB hosts.
// A URL that names no database (or a system schema) uses `abilityvillage`.
export function mysqlPoolOptions(url: string, extra: PoolOptions = {}, options: { defaultDatabase?: boolean } = {}): PoolOptions {
  const result: PoolOptions = { uri: url, ...extra };
  try {
    const parsed = new URL(url);
    if (!parsed.searchParams.has("ssl") && /tidbcloud\.com$/i.test(parsed.hostname)) {
      result.ssl = { minVersion: "TLSv1.2", rejectUnauthorized: true };
    }
    if (options.defaultDatabase !== false && needsDefaultDatabase(url)) result.database = DEFAULT_DATABASE;
  } catch {
    // Leave as-is.
  }
  return result;
}
