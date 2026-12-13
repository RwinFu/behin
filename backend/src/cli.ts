import { readFile } from "node:fs/promises";
import { readFileSync } from "node:fs";
import { randomUUID } from "node:crypto";
import { database, migrate, root, transaction, type Database } from "./db.js";
import {
  passwordHash,
  email,
  validateCatalog,
  contentSchema,
} from "./security.js";
export async function seed(db: Database) {
  const data = JSON.parse(
    await readFile(root + "backend/seed/public.json", "utf8"),
  );
  validateCatalog(data.catalog);
  contentSchema.parse(data.content);
  await transaction(db, async (c) => {
    const inserted = (
      await c.query(
        "INSERT INTO cms(id,draft_catalog,published_catalog,draft_content,published_content) VALUES(1,$1,$1,$2,$2) ON CONFLICT(id) DO NOTHING RETURNING id",
        [JSON.stringify(data.catalog), JSON.stringify(data.content)],
      )
    ).rows;
    if (inserted.length)
      await c.query(
        "INSERT INTO catalog_versions(revision,catalog,content) VALUES(1,$1,$2)",
        [JSON.stringify(data.catalog), JSON.stringify(data.content)],
      );
  });
}
export async function createAdmin(
  db: Database,
  address: string,
  password: string,
) {
  address = email.parse(address);
  if (password.length < 14 || password.length > 256)
    throw new Error("Password must have 14–256 characters");
  const hashed = await passwordHash(password);
  await transaction(db, async (c) => {
    const id = randomUUID();
    const row = (
      await c.query(
        "INSERT INTO admins(id,email,password_hash) VALUES($1,$2,$3) ON CONFLICT(email) DO UPDATE SET password_hash=$3 RETURNING id",
        [id, address, hashed],
      )
    ).rows[0];
    await c.query("DELETE FROM sessions WHERE admin_id=$1", [row.id]);
    await c.query(
      "INSERT INTO audit_log(actor,action,target) VALUES($1,$2,$3)",
      [row.id, "admin_password_reset", row.id],
    );
  });
}
// Only execute commands when this module is the CLI entry, not when imported by tests.
if (process.argv[1] && /\/(cli\.ts|cli\.js)$/.test(process.argv[1])) {
  const db = database(process.env.DATABASE_URL || "");
  try {
    const command = process.argv[2];
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
    if (command === "migrate") await migrate(db);
    else if (command === "seed") await seed(db);
    else if (command === "admin-create") {
      const password = readFileSync(0, "utf8").trim();
      await createAdmin(db, process.argv[3] || "", password);
    } else if (command === "prune") {
      const days = Number(process.argv[3]);
      if (
        !Number.isInteger(days) ||
        days < 1 ||
        process.argv[4] !== "--confirm"
      )
        throw new Error("Usage: prune <retention-days> --confirm");
      await transaction(db, async (c) => {
        await c.query("DELETE FROM sessions WHERE expires_at<=now()");
        await c.query(
          "DELETE FROM submissions WHERE created_at<now()-($1 * interval '1 day')",
          [days],
        );
        await c.query(
          "DELETE FROM newsletter WHERE status<>'approved' AND created_at<now()-($1 * interval '1 day')",
          [days],
        );
        await c.query("INSERT INTO audit_log(action,target) VALUES($1,$2)", [
          "retention_prune",
          String(days),
        ]);
      });
    } else
      throw new Error(
        "Commands: migrate, seed, admin-create <email> (password via stdin), prune <days> --confirm",
      );
    console.log("Command completed.");
  } catch (e) {
    console.error((e as Error).message);
    process.exitCode = 1;
  } finally {
    await db.end();
  }
}
