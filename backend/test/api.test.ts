import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { PGlite } from "@electric-sql/pglite";
import { buildApp } from "../src/app.js";
import { database, migrate, type Database } from "../src/db.js";
import { seed, createAdmin } from "../src/cli.js";
import { fileType } from "../src/security.js";
let db: Database,
  app: Awaited<ReturnType<typeof buildApp>>,
  cookie = "",
  csrf = "";
const origin = "http://localhost:3000";
const payload = {
  name: "Test User",
  email: "user@example.test",
  phone: "+31000000000",
  company: "Example",
  language: "en",
  consent: true,
  category: "ti",
  grade: "Grade 2",
  quantity: 2,
  unit: "kg",
  details: "Reference only",
};
const headers = () => ({ origin, cookie, "x-csrf-token": csrf });
async function login(ip = "127.0.0.1") {
  const res = await app.inject({
    method: "POST",
    url: "/api/auth/login",
    remoteAddress: ip,
    headers: { origin },
    payload: {
      email: "owner@example.test",
      password: "Test-only-password-9824",
    },
  });
  assert.equal(res.statusCode, 200, res.body);
  cookie = String(res.headers["set-cookie"]).split(";")[0];
  csrf = res.json().csrf;
  return res;
}
before(async () => {
  if (process.env.TEST_DATABASE_URL) {
    if (!new URL(process.env.TEST_DATABASE_URL).pathname.endsWith("_test"))
      throw new Error("Tests require a disposable *_test database");
    db = database(process.env.TEST_DATABASE_URL);
    await db.query("DROP SCHEMA public CASCADE; CREATE SCHEMA public");
  } else {
    const pg = new PGlite();
    const query = async (sql: string, params: any[] = []) => {
      if (!params.length && sql.split(";").filter((v) => v.trim()).length > 1) {
        const result = await pg.exec(sql);
        return { rows: result.at(-1)?.rows || [] };
      }
      const result = await pg.query(sql, params);
      return { rows: result.rows as any[], rowCount: result.affectedRows };
    };
    db = {
      query,
      connect: async () => ({ query, release() {} }),
      end: () => pg.close(),
    };
  }
  if (
    process.env.TEST_DATABASE_URL &&
    !(await db.query("SELECT 1 FROM pg_roles WHERE rolname='behin_app'")).rows
      .length
  )
    await db.query("CREATE ROLE behin_app NOLOGIN");
  await migrate(db);
  await migrate(db);
  await seed(db);
  await seed(db);
  await createAdmin(db, "owner@example.test", "Test-only-password-9824");
  app = await buildApp(db, {
    origins: [origin],
    secret: "test-only-session-secret-0123456789abcdef",
    production: false,
  });
  await app.ready();
});
after(async () => {
  await app?.close();
  await db?.end();
});
test("migrations/seed are repeatable and preserve 42 public products", async () => {
  const res = await app.inject("/api/catalog");
  assert.equal(res.statusCode, 200);
  assert.equal(res.json().catalog.products.length, 42);
  assert.equal(
    Number((await db.query("SELECT count(*) AS count FROM cms")).rows[0].count),
    1,
  );
});
test("admin endpoints reject anonymous access and origin spoofing", async () => {
  assert.equal((await app.inject("/api/admin/submissions")).statusCode, 401);
  assert.equal(
    (
      await app.inject({
        method: "POST",
        url: "/api/auth/login",
        headers: { origin: "https://evil.test" },
        payload: {
          email: "owner@example.test",
          password: "Test-only-password-9824",
        },
      })
    ).statusCode,
    403,
  );
});
test("login uses HttpOnly/SameSite cookie, session CSRF and logout invalidation", async () => {
  const res = await login();
  assert.match(String(res.headers["set-cookie"]), /HttpOnly/);
  assert.match(String(res.headers["set-cookie"]), /SameSite=Strict/i);
  assert.ok(!res.body.includes("password"));
  assert.equal(
    (await app.inject({ url: "/api/auth/session", headers: { cookie } })).json()
      .csrf,
    csrf,
  );
  assert.equal(
    (
      await app.inject({
        method: "POST",
        url: "/api/auth/logout",
        headers: { cookie, origin },
      })
    ).statusCode,
    403,
  );
  assert.equal(
    (
      await app.inject({
        method: "POST",
        url: "/api/auth/logout",
        headers: headers(),
      })
    ).statusCode,
    200,
  );
  assert.equal(
    (await app.inject({ url: "/api/admin/catalog", headers: { cookie } }))
      .statusCode,
    401,
  );
  await login();
});
test("RFQ is persisted and retries are idempotent, without exposing private data", async () => {
  const key = randomUUID();
  const request = {
    method: "POST" as const,
    url: "/api/rfqs",
    headers: { origin, "idempotency-key": key },
    payload,
  };
  const first = await app.inject(request);
  assert.equal(first.statusCode, 201, first.body);
  assert.match(first.json().reference, /^RFQ-[A-F0-9]{20}$/);
  assert.ok(!first.body.includes(payload.email));
  const retry = await app.inject(request);
  assert.equal(retry.statusCode, 200);
  assert.equal(retry.json().reference, first.json().reference);
  assert.equal(
    (await app.inject({ ...request, payload: { ...payload, quantity: 3 } }))
      .statusCode,
    409,
  );
  assert.equal(
    Number(
      (
        await db.query(
          "SELECT count(*) AS count FROM submissions WHERE idempotency_key=$1",
          [key],
        )
      ).rows[0].count,
    ),
    1,
  );
  assert.equal(
    (await app.inject("/api/rfqs/" + first.json().reference)).statusCode,
    404,
  );
});
test("invalid, missing-consent, honeypot and unknown payload fields never save", async () => {
  for (const invalid of [
    { ...payload, quantity: -1 },
    { ...payload, consent: false },
    { ...payload, website: "spam" },
    { ...payload, unexpected: "field" },
  ]) {
    assert.equal(
      (
        await app.inject({
          method: "POST",
          url: "/api/rfqs",
          headers: { origin, "idempotency-key": randomUUID() },
          payload: invalid,
        })
      ).statusCode,
      400,
    );
  }
});
test("contact accepts validated data only after database insert", async () => {
  const res = await app.inject({
    method: "POST",
    url: "/api/contact",
    headers: { origin, "idempotency-key": randomUUID() },
    payload: {
      name: "Contact",
      email: "c@example.test",
      phone: "123456",
      language: "fa",
      consent: true,
      subject: "Inquiry",
      message: "Test message",
    },
  });
  assert.equal(res.statusCode, 201, res.body);
  assert.match(res.json().reference, /^MSG-/);
});
test("newsletter is deduplicated and records pending consent, not email delivery", async () => {
  for (let i = 0; i < 2; i++)
    assert.equal(
      (
        await app.inject({
          method: "POST",
          url: "/api/newsletter",
          headers: { origin },
          payload: { email: "news@example.test", consent: true },
        })
      ).statusCode,
      200,
    );
  const rows = (await db.query("SELECT * FROM newsletter")).rows;
  assert.equal(rows.length, 1);
  assert.equal(rows[0].status, "pending");
});
test("draft stays private; optimistic locking, publish and version history work", async () => {
  const draft = (
    await app.inject({ url: "/api/admin/catalog", headers: { cookie } })
  ).json();
  draft.catalog.products[0].fa = "نام آزمایشی";
  draft.content.en.aboutTitle = "Edited | BEHINTECH";
  const saved = await app.inject({
    method: "PUT",
    url: "/api/admin/catalog",
    headers: headers(),
    payload: {
      revision: draft.revision,
      catalog: draft.catalog,
      content: draft.content,
    },
  });
  assert.equal(saved.statusCode, 200, saved.body);
  assert.notEqual(
    (await app.inject("/api/catalog")).json().catalog.products[0].fa,
    "نام آزمایشی",
  );
  const stale = await app.inject({
    method: "PUT",
    url: "/api/admin/catalog",
    headers: headers(),
    payload: {
      revision: draft.revision,
      catalog: draft.catalog,
      content: draft.content,
    },
  });
  assert.equal(stale.statusCode, 409);
  const revision = saved.json().revision;
  assert.equal(
    (
      await app.inject({
        method: "POST",
        url: "/api/admin/catalog/publish",
        headers: headers(),
        payload: { revision },
      })
    ).statusCode,
    200,
  );
  assert.equal(
    (await app.inject("/api/catalog")).json().catalog.products[0].fa,
    "نام آزمایشی",
  );
  assert.match((await app.inject("/js/data.js")).body, /نام آزمایشی/);
  assert.match((await app.inject("/js/site.js")).body, /Edited/);
  assert.ok(
    (
      await app.inject({
        url: "/api/admin/catalog/versions",
        headers: { cookie },
      })
    ).json().items.length >= 2,
  );
});
test("CMS blocks executable URLs, broken references, prototype keys and sanitizes HTML", async () => {
  const state = (
    await app.inject({ url: "/api/admin/catalog", headers: { cookie } })
  ).json();
  for (const mutate of [
    (v: any) => (v.catalog.products[0].img = "javascript:alert(1)"),
    (v: any) => (v.catalog.products[0].grades = ["GRD-MISSING"]),
    (v: any) => v.catalog.products.push({ ...v.catalog.products[0] }),
  ]) {
    const copy = structuredClone(state);
    mutate(copy);
    delete copy.publishedRevision;
    assert.equal(
      (
        await app.inject({
          method: "PUT",
          url: "/api/admin/catalog",
          headers: headers(),
          payload: copy,
        })
      ).statusCode,
      400,
    );
  }
  state.content.en.aboutTitle =
    "<img src=x onerror=alert(1)><script>alert(1)</script>Safe";
  delete state.publishedRevision;
  const saved = await app.inject({
    method: "PUT",
    url: "/api/admin/catalog",
    headers: headers(),
    payload: state,
  });
  assert.equal(saved.statusCode, 200);
  await app.inject({
    method: "POST",
    url: "/api/admin/catalog/publish",
    headers: headers(),
    payload: { revision: saved.json().revision },
  });
  const publicData = (await app.inject("/api/catalog")).json();
  assert.equal(publicData.content.en.aboutTitle, "Safe");
});
test("private attachment download, status update and erasure are protected", async () => {
  const submission = (await db.query("SELECT id FROM submissions LIMIT 1"))
    .rows[0];
  const id = randomUUID();
  await db.query(
    "INSERT INTO attachments(id,submission_id,name,mime,bytes) VALUES($1,$2,$3,$4,$5)",
    [
      id,
      submission.id,
      "drawing.pdf",
      "application/pdf",
      Buffer.from("%PDF-1.7\n"),
    ],
  );
  assert.equal(
    (await app.inject("/api/admin/attachments/" + id)).statusCode,
    401,
  );
  const file = await app.inject({
    url: "/api/admin/attachments/" + id,
    headers: { cookie },
  });
  assert.equal(file.statusCode, 200);
  assert.match(String(file.headers["content-disposition"]), /^attachment/);
  assert.equal(file.body, "%PDF-1.7\n");
  assert.equal(
    (
      await app.inject({
        method: "PATCH",
        url: "/api/admin/submissions/" + submission.id,
        headers: headers(),
        payload: { status: "in_progress", notes: "Internal" },
      })
    ).statusCode,
    200,
  );
  assert.equal(
    (
      await app.inject({
        method: "DELETE",
        url: "/api/admin/submissions/" + submission.id,
        headers: headers(),
      })
    ).statusCode,
    200,
  );
  assert.equal(
    (await db.query("SELECT * FROM attachments WHERE id=$1", [id])).rows.length,
    0,
  );
});
test("login is rate limited and assets do not leak filesystem secrets", async () => {
  for (let i = 0; i < 5; i++)
    assert.equal(
      (
        await app.inject({
          method: "POST",
          url: "/api/auth/login",
          remoteAddress: "127.0.0.9",
          headers: { origin },
          payload: { email: "bad@example.test", password: "wrong" },
        })
      ).statusCode,
      401,
    );
  assert.equal(
    (
      await app.inject({
        method: "POST",
        url: "/api/auth/login",
        remoteAddress: "127.0.0.9",
        headers: { origin },
        payload: { email: "bad@example.test", password: "wrong" },
      })
    ).statusCode,
    429,
  );
  assert.ok([403, 404].includes((await app.inject("/.env")).statusCode));
  assert.equal((await app.inject("/backend/seed/public.json")).statusCode, 404);
  assert.equal((await app.inject("/admin/not-a-file")).statusCode, 404);
});
test("file signatures reject arbitrary HTML and accept only allowed magic bytes", () => {
  assert.equal(fileType(Buffer.from("<script>alert(1)</script>")), null);
  assert.equal(fileType(Buffer.from("%PDF-1.7")), "application/pdf");
});

test("multipart RFQ validates uploaded magic, stores privately and rejects mismatch/oversize", async () => {
  const post = async (name: string, mime: string, bytes: Buffer) => {
    const boundary = "behin-test-" + randomUUID();
    const body = Buffer.concat([
      Buffer.from(
        "--" +
          boundary +
          '\r\nContent-Disposition: form-data; name="payload"\r\n\r\n' +
          JSON.stringify(payload) +
          "\r\n--" +
          boundary +
          '\r\nContent-Disposition: form-data; name="files"; filename="' +
          name +
          '"\r\nContent-Type: ' +
          mime +
          "\r\n\r\n",
      ),
      bytes,
      Buffer.from("\r\n--" + boundary + "--\r\n"),
    ]);
    return app.inject({
      method: "POST",
      url: "/api/rfqs",
      remoteAddress: "127.0.0.20",
      headers: {
        origin,
        "idempotency-key": randomUUID(),
        "content-type": "multipart/form-data; boundary=" + boundary,
      },
      payload: body,
    });
  };
  assert.equal(
    (
      await post(
        "drawing.pdf",
        "application/pdf",
        Buffer.from("%PDF-1.7\nTest"),
      )
    ).statusCode,
    201,
  );
  const file = (
    await db.query(
      "SELECT a.id FROM attachments a WHERE a.name='drawing.pdf' LIMIT 1",
    )
  ).rows[0];
  assert.ok(file);
  assert.equal(
    (await app.inject("/api/admin/attachments/" + file.id)).statusCode,
    401,
  );
  assert.equal(
    (
      await post(
        "drawing.pdf",
        "application/pdf",
        Buffer.from("<script>bad</script>"),
      )
    ).statusCode,
    400,
  );
  assert.equal(
    (await post("drawing.html", "application/pdf", Buffer.from("%PDF-1.7")))
      .statusCode,
    400,
  );
  const big = Buffer.alloc(10 * 1024 * 1024 + 1);
  big.write("%PDF-1.7");
  assert.equal(
    (await post("drawing.pdf", "application/pdf", big)).statusCode,
    413,
  );
});

test("admin page has restrictive CSP and no public account provisioning endpoint", async () => {
  const page = await app.inject("/admin/");
  assert.equal(page.statusCode, 200);
  assert.match(
    String(page.headers["content-security-policy"]),
    /script-src 'self'/,
  );
  assert.ok(
    !String(page.headers["content-security-policy"]).includes("unsafe-inline"),
  );
  assert.equal(
    (
      await app.inject({
        method: "POST",
        url: "/api/auth/register",
        headers: { origin },
        payload: {},
      })
    ).statusCode,
    404,
  );
});

test("encoded/alternate paths cannot bypass private route authentication", async () => {
  for (const path of [
    "/api/admin/submissions",
    "/api/%61dmin/submissions",
    "/api/admin%2Fsubmissions",
    "/api//admin/submissions",
    "/api/admin/attachments/" + randomUUID(),
  ]) {
    const response = await app.inject(path);
    assert.ok(
      [400, 401, 403, 404].includes(response.statusCode),
      path + " " + response.statusCode,
    );
  }
});
test("production session cookies are Secure and weak deployment settings fail closed", async () => {
  const secure = await buildApp(db, {
    origins: ["https://example.test"],
    secret: "test-only-session-secret-0123456789abcdef",
    production: true,
  });
  try {
    const login = await secure.inject({
      method: "POST",
      url: "/api/auth/login",
      headers: { origin: "https://example.test" },
      payload: {
        email: "owner@example.test",
        password: "Test-only-password-9824",
      },
    });
    assert.equal(login.statusCode, 200);
    assert.match(String(login.headers["set-cookie"]), /__Host-behin_session=/);
    assert.match(String(login.headers["set-cookie"]), /Secure/);
  } finally {
    await secure.close();
  }
  await assert.rejects(() =>
    buildApp(db, { origins: [origin], secret: "weak", production: true }),
  );
  await assert.rejects(() =>
    buildApp(db, {
      origins: [origin],
      secret: "test-only-session-secret-0123456789abcdef",
      production: true,
    }),
  );
});

test("public CMS photos are re-encoded and remain separate from private request files", async () => {
  const { default: sharp } = await import("sharp");
  const png = await sharp({
    create: { width: 4, height: 4, channels: 3, background: "#173454" },
  })
    .png()
    .toBuffer();
  const boundary = "media-" + randomUUID();
  const bytes = Buffer.concat([
    Buffer.from(
      "--" +
        boundary +
        '\r\nContent-Disposition: form-data; name="image"; filename="photo.png"\r\nContent-Type: image/png\r\n\r\n',
    ),
    png,
    Buffer.from("\r\n--" + boundary + "--\r\n"),
  ]);
  const upload = await app.inject({
    method: "POST",
    url: "/api/admin/media",
    headers: {
      ...headers(),
      "content-type": "multipart/form-data; boundary=" + boundary,
    },
    payload: bytes,
  });
  assert.equal(upload.statusCode, 200, upload.body);
  assert.match(upload.json().path, /^uploads\/[a-f0-9-]+\.jpg$/);
  const image = await app.inject("/images/" + upload.json().path);
  assert.equal(image.statusCode, 200);
  assert.equal(image.headers["content-type"], "image/jpeg");
  const metadata = await sharp(image.rawPayload).metadata();
  assert.equal(metadata.width, 4);
  assert.equal(metadata.exif, undefined);
});

test(
  "runtime database role has no schema or administrator-write privileges",
  { skip: !process.env.TEST_DATABASE_URL },
  async () => {
    const c = await db.connect();
    try {
      await c.query("BEGIN");
      await c.query("SET LOCAL ROLE behin_app");
      assert.equal((await c.query("SELECT id FROM cms")).rows.length, 1);
      await assert.rejects(() =>
        c.query(
          "INSERT INTO admins(id,email,password_hash) VALUES('00000000-0000-0000-0000-000000000001','forbidden@example.test','bad')",
        ),
      );
      await c.query("ROLLBACK");
      await c.query("BEGIN");
      await c.query("SET LOCAL ROLE behin_app");
      await assert.rejects(() =>
        c.query("CREATE TABLE forbidden_runtime_ddl (id integer)"),
      );
    } finally {
      await c.query("ROLLBACK");
      c.release();
    }
  },
);

test("published HTML is crawlable in both languages and metadata ignores untrusted request hosts", async () => {
  const catalog = (await app.inject("/api/catalog")).json().catalog;
  const product = catalog.products[0];
  for (const lang of ["fa", "en"]) {
    const result = await app.inject({
      url: `/${lang}/product/${product.id}/`,
      headers: { host: "untrusted.example" },
    });
    assert.equal(result.statusCode, 200);
    assert.ok(result.body.includes(lang === "fa" ? product.fa : product.name));
    assert.ok(result.body.includes(product.std));
    assert.ok(
      result.body.includes(`href="${origin}/${lang}/product/${product.id}/"`),
    );
    assert.ok(!result.body.includes("untrusted.example"));
    assert.equal(result.headers["content-language"], lang);
  }
  const missing = await app.inject("/en/product/UNKNOWN/");
  assert.equal(missing.statusCode, 404);
  assert.ok(missing.body.includes("noindex,follow"));
  const receipt = await app.inject("/thank-you.html?ref=PRIVATE-REFERENCE");
  assert.ok(receipt.body.includes("noindex,follow"));
  assert.ok(!receipt.body.includes("PRIVATE-REFERENCE"));
  assert.equal(
    (await app.inject("/api/health")).headers["x-robots-tag"],
    "noindex, nofollow",
  );
  assert.equal(
    (await app.inject("/admin/")).headers["x-robots-tag"],
    "noindex, nofollow",
  );
  const xml = await app.inject("/sitemap.xml");
  assert.equal(xml.statusCode, 200);
  assert.ok(xml.body.includes(`/${"en"}/product/${product.id}/`));
  assert.ok(
    !(await app.inject("/robots.txt")).body.includes("Disallow: /thank-you"),
  );
});

test("SEO uses published CMS data immediately and never leaks a draft record name", async () => {
  const state = (
    await db.query("SELECT draft_catalog,published_catalog FROM cms WHERE id=1")
  ).rows[0];
  const draft = structuredClone(state.draft_catalog),
    published = structuredClone(state.published_catalog);
  const id = published.products[0].id;
  draft.products[0].name = "SEO-DRAFT-NOT-PUBLIC";
  try {
    await db.query("UPDATE cms SET draft_catalog=$1 WHERE id=1", [
      JSON.stringify(draft),
    ]);
    assert.ok(
      !(await app.inject(`/en/product/${id}/`)).body.includes(
        "SEO-DRAFT-NOT-PUBLIC",
      ),
    );
    published.products[0].name = "SEO-PUBLISHED-LIVE";
    await db.query("UPDATE cms SET published_catalog=$1 WHERE id=1", [
      JSON.stringify(published),
    ]);
    const html = await app.inject(`/en/product/${id}/`);
    assert.ok(html.body.includes("SEO-PUBLISHED-LIVE"));
    assert.ok(!html.body.includes("SEO-DRAFT-NOT-PUBLIC"));
    published.products = published.products.filter((p: any) => p.id !== id);
    await db.query("UPDATE cms SET published_catalog=$1 WHERE id=1", [
      JSON.stringify(published),
    ]);
    assert.equal((await app.inject(`/en/product/${id}/`)).statusCode, 404);
    assert.ok(
      !(await app.inject("/sitemap.xml")).body.includes(`/product/${id}/`),
    );
  } finally {
    await db.query(
      "UPDATE cms SET draft_catalog=$1,published_catalog=$2 WHERE id=1",
      [
        JSON.stringify(state.draft_catalog),
        JSON.stringify(state.published_catalog),
      ],
    );
  }
});
