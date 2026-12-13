import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  mkdtempSync,
  readFileSync,
  statSync,
  existsSync,
  rmSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { root } from "../src/db.js";
test("environment bootstrap generates distinct private secrets and never overwrites an existing file", () => {
  const dir = mkdtempSync(join(tmpdir(), "behin-env-"));
  try {
    const run = () =>
      spawnSync(process.execPath, [root + "scripts/setup-env.cjs", "--local"], {
        cwd: dir,
        encoding: "utf8",
      });
    const first = run();
    assert.equal(first.status, 0);
    const content = readFileSync(join(dir, ".env"), "utf8");
    const secrets = content
      .split("\n")
      .slice(0, 3)
      .map((line) => line.split("=")[1]);
    assert.equal(new Set(secrets).size, 3);
    assert.ok(
      secrets.every((s) => s.length === 64 && !first.stdout.includes(s)),
    );
    assert.equal(statSync(join(dir, ".env")).mode & 0o777, 0o600);
    assert.equal(run().status, 1);
    assert.equal(readFileSync(join(dir, ".env"), "utf8"), content);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
test("environment bootstrap rejects invalid domains without writing secrets", () => {
  const dir = mkdtempSync(join(tmpdir(), "behin-invalid-env-"));
  try {
    const result = spawnSync(
      process.execPath,
      [root + "scripts/setup-env.cjs", "https://example.test/path"],
      { cwd: dir, encoding: "utf8" },
    );
    assert.equal(result.status, 1);
    assert.equal(existsSync(join(dir, ".env")), false);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
