import { createHash } from "node:crypto";
import mysql from "mysql2/promise";

const token = process.env.OUTRANK_WEBHOOK_TOKEN;
if (!token) throw new Error("OUTRANK_WEBHOOK_TOKEN is not configured.");

if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not configured.");

const hash = createHash("sha256").update(token).digest("hex");
const connection = await mysql.createConnection(process.env.DATABASE_URL);
await connection.execute(
  `INSERT INTO cms_settings (settingKey, settingGroup, label, value)
   VALUES ('security.outrankWebhookTokenSha256', 'security', 'Outrank webhook token hash', ?)
   ON DUPLICATE KEY UPDATE value = VALUES(value), updatedAt = NOW()`,
  [hash],
);
await connection.end();
console.log("Outrank webhook token hash synchronized.");
