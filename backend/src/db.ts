import pg from "pg";
import { readFile, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
export interface Result {
  rows: any[];
  rowCount?: number | null;
}
export interface Connection {
  query(sql: string, params?: any[]): Promise<Result>;
  release(): void;
}
export interface Database {
  query(sql: string, params?: any[]): Promise<Result>;
  connect(): Promise<Connection>;
  end(): Promise<void>;
}
export const root = fileURLToPath(new URL("../../", import.meta.url));
export function database(url: string): Database {
  const pool = new pg.Pool({
    connectionString: url,
    max: 10,
    connectionTimeoutMillis: 5000,
    idleTimeoutMillis: 30000,
  });
  pool.on("error", () =>
    console.error(
      "Database connection lost; reconnecting on the next request.",
    ),
  );
  return pool;
}
export async function transaction<T>(
  db: Database,
  fn: (c: Connection) => Promise<T>,
): Promise<T> {
  const c = await db.connect();
  try {
    await c.query("BEGIN");
    const result = await fn(c);
    await c.query("COMMIT");
    return result;
  } catch (e) {
    await c.query("ROLLBACK");
    throw e;
  } finally {
    c.release();
  }
}
export async function migrate(db: Database) {
  await db.query(
    "CREATE TABLE IF NOT EXISTS schema_migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())",
  );
  for (const name of (await readdir(root + "backend/migrations"))
    .filter((n) => n.endsWith(".sql"))
    .sort()) {
    await transaction(db, async (c) => {
      if (
        !(
          await c.query("SELECT name FROM schema_migrations WHERE name=$1", [
            name,
          ])
        ).rows.length
      ) {
        await c.query(
          await readFile(root + "backend/migrations/" + name, "utf8"),
        );
        await c.query("INSERT INTO schema_migrations(name) VALUES($1)", [name]);
      }
    });
  }
  if (
    (await db.query("SELECT 1 FROM pg_roles WHERE rolname='behin_app'")).rows
      .length
  ) {
    await db.query(`GRANT USAGE ON SCHEMA public TO behin_app;
   GRANT SELECT ON admins TO behin_app;
   GRANT SELECT,INSERT,UPDATE,DELETE ON sessions,submissions,attachments,newsletter TO behin_app;
   GRANT SELECT,UPDATE ON cms TO behin_app;
   GRANT SELECT,INSERT ON catalog_versions,audit_log,media TO behin_app;
   GRANT USAGE,SELECT ON ALL SEQUENCES IN SCHEMA public TO behin_app;`);
  }
}
