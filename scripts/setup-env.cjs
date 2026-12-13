#!/usr/bin/env node
// Generate independent deployment secrets locally, never via chat or Git.
const { randomBytes } = require("node:crypto"),
  fs = require("node:fs"),
  path = require("node:path");
const host = process.argv[2],
  local = host === "--local";
if (
  !local &&
  (!host ||
    !/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i.test(host))
) {
  console.error(
    "Usage: node scripts/setup-env.cjs your-domain.example | --local",
  );
  process.exit(1);
}
const contents = [
  "POSTGRES_PASSWORD=" + randomBytes(32).toString("hex"),
  "APP_DB_PASSWORD=" + randomBytes(32).toString("hex"),
  "SESSION_SECRET=" + randomBytes(32).toString("hex"),
  "NODE_ENV=" + (local ? "development" : "production"),
  "PUBLIC_HOST=" + (local ? "localhost" : host.toLowerCase()),
  "PUBLIC_ORIGINS=" +
    (local
      ? "http://localhost:3000,http://127.0.0.1:3000"
      : "https://" + host.toLowerCase()),
  "TRUST_PROXY_HOPS=" + (local ? "0" : "1"),
  "",
].join("\n");
try {
  fs.writeFileSync(path.join(process.cwd(), ".env"), contents, {
    flag: "wx",
    mode: 0o600,
  });
  console.log(
    "Created private .env. Secrets were not printed. Keep it outside Git and back it up securely.",
  );
} catch (error) {
  console.error(
    error.code === "EEXIST"
      ? "Refusing to overwrite existing .env. Rotate existing credentials deliberately."
      : "Could not create .env.",
  );
  process.exit(1);
}
