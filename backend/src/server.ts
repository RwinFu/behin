import { buildApp } from "./app.js";
import { database } from "./db.js";
if (
  !process.env.DATABASE_URL ||
  !process.env.SESSION_SECRET ||
  !process.env.PUBLIC_ORIGINS
)
  throw new Error(
    "DATABASE_URL, SESSION_SECRET and PUBLIC_ORIGINS are required",
  );
const db = database(process.env.DATABASE_URL);
const hops = Number(process.env.TRUST_PROXY_HOPS || 0);
if (!Number.isInteger(hops) || hops < 0 || hops > 3)
  throw new Error("TRUST_PROXY_HOPS must be 0–3");
const app = await buildApp(db, {
  secret: process.env.SESSION_SECRET,
  origins: process.env.PUBLIC_ORIGINS.split(",").map((v) => v.trim()),
  production: process.env.NODE_ENV === "production",
  trustProxy: hops,
  logger: true,
  siteUrl: process.env.SITE_URL,
});
const shutdown = async () => {
  await app.close();
  await db.end();
};
process.once("SIGTERM", () => void shutdown());
process.once("SIGINT", () => void shutdown());
await app.listen({ host: "0.0.0.0", port: Number(process.env.PORT || 3000) });
