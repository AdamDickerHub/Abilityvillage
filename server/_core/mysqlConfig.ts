import type { PoolOptions } from "mysql2/promise";

// TiDB Cloud (and Manus's TiDB) require TLS. Connection strings copied from the
// TiDB console do not always carry an `ssl` parameter, so add it for TiDB hosts.
export function mysqlPoolOptions(url: string, extra: PoolOptions = {}): PoolOptions {
  const options: PoolOptions = { uri: url, ...extra };
  try {
    const parsed = new URL(url);
    const hasSsl = parsed.searchParams.has("ssl");
    if (!hasSsl && /tidbcloud\.com$/i.test(parsed.hostname)) {
      options.ssl = { minVersion: "TLSv1.2", rejectUnauthorized: true };
    }
  } catch {
    // Not a URL mysql2 can't handle either; leave as-is.
  }
  return options;
}
