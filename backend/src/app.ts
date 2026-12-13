import {
  pages as seoPages,
  renderSeo,
  sitemap,
  robots,
  siteBase,
  type Language,
} from "./seo.js";
import Fastify, { type FastifyRequest } from "fastify";
import cookie from "@fastify/cookie";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import multipart from "@fastify/multipart";
import rateLimit from "@fastify/rate-limit";
import staticFiles from "@fastify/static";
import { readFile } from "node:fs/promises";
import { randomBytes, randomUUID } from "node:crypto";
import { basename } from "node:path";
import { z } from "zod";
import sharp from "sharp";
import { type Database, transaction, root } from "./db.js";
import {
  hash,
  csrf,
  equal,
  passwordHash,
  verifyPassword,
  email,
  rfqSchema,
  contactSchema,
  newsletterSchema,
  validateCatalog,
  contentSchema,
  publicSafe,
  fileType,
} from "./security.js";

export interface Config {
  origins: string[];
  secret: string;
  production: boolean;
  trustProxy?: number;
  logger?: boolean;
  siteUrl?: string;
}
export async function buildApp(db: Database, config: Config) {
  if (config.secret.length < 32 || /replace|changeme/i.test(config.secret))
    throw new Error("Set a random SESSION_SECRET of at least 32 characters");
  if (
    !config.origins.length ||
    config.origins.some(
      (o) =>
        new URL(o).origin !== o ||
        (config.production && !o.startsWith("https://")),
    )
  )
    throw new Error(
      "PUBLIC_ORIGINS must list exact origins (HTTPS in production)",
    );
  const app = Fastify({
    logger: config.logger
      ? {
          redact: [
            "req.headers.cookie",
            "req.headers.authorization",
            "res.headers.set-cookie",
          ],
          serializers: {
            req: (r) => ({ method: r.method, url: r.url?.split("?")[0] }),
          },
        }
      : false,
    bodyLimit: 524288,
    requestTimeout: 60000,
    connectionTimeout: 10000,
    keepAliveTimeout: 5000,
    trustProxy: config.trustProxy
      ? (_address: string, hop: number) => hop < config.trustProxy!
      : false,
  });
  app.addHook("onSend", async (req, reply, payload) => {
    if (/^\/(?:admin|api)(?:\/|$)/.test(req.url.split("?")[0]))
      reply.header("X-Robots-Tag", "noindex, nofollow");
    return payload;
  });
  await app.register(cookie);
  await app.register(cors, {
    origin: config.origins,
    credentials: true,
    allowedHeaders: ["Content-Type", "X-CSRF-Token", "Idempotency-Key"],
  });
  await app.register(helmet, {
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
    hsts: config.production ? { maxAge: 31536000 } : false,
  });
  await app.register(rateLimit, {
    max: 120,
    timeWindow: "1 minute",
    allowList: (req) => !(req.routeOptions.url || req.url).startsWith("/api/"),
  });
  await app.register(multipart, {
    limits: {
      fileSize: 10 * 1024 * 1024,
      files: 3,
      fields: 1,
      fieldSize: 65536,
      parts: 4,
    },
  });
  const sessionCookie = config.production
    ? "__Host-behin_session"
    : "behin_session";
  const auth = async (req: FastifyRequest) => {
    const token = req.cookies[sessionCookie] || "";
    if (!token || token.length > 200)
      throw Object.assign(new Error("Authentication required"), {
        statusCode: 401,
      });
    const row = (
      await db.query(
        "SELECT a.id,a.email FROM sessions s JOIN admins a ON a.id=s.admin_id WHERE s.token_hash=$1 AND s.expires_at>now()",
        [hash(token)],
      )
    ).rows[0];
    if (!row)
      throw Object.assign(new Error("Authentication required"), {
        statusCode: 401,
      });
    if (
      !["GET", "HEAD"].includes(req.method) &&
      !equal(
        String(req.headers["x-csrf-token"] || ""),
        csrf(token, config.secret),
      )
    )
      throw Object.assign(new Error("CSRF check failed"), { statusCode: 403 });
    return { ...row, csrf: csrf(token, config.secret) };
  };
  app.addHook("onRequest", async (req, reply) => {
    const route = req.routeOptions.url || req.url;
    if (route.startsWith("/api/") || route.startsWith("/admin"))
      reply.header("Cache-Control", "no-store");
    if (
      route.startsWith("/api/") &&
      !["GET", "HEAD", "OPTIONS"].includes(req.method) &&
      !config.origins.includes(String(req.headers.origin || ""))
    )
      return reply.code(403).send({ error: "Origin not allowed" });
    if (route.startsWith("/api/admin/")) (req as any).admin = await auth(req);
  });
  app.setErrorHandler((err, req, reply) => {
    if (err instanceof z.ZodError)
      return reply.code(400).send({
        error: "Invalid input",
        fields: err.issues.map((i) => i.path.join(".")),
      });
    const error = err as any;
    const status =
      error.statusCode >= 400 && error.statusCode < 500
        ? error.statusCode
        : 500;
    // No SQL, credentials, payloads, tokens or file contents in errors or logs.
    if (status === 500) req.log.error({ requestId: req.id }, "Request failed");
    reply
      .code(status)
      .send({ error: status === 500 ? "Service unavailable" : error.message });
  });
  const audit = async (c: any, actor: string, action: string, target: string) =>
    c.query("INSERT INTO audit_log(actor,action,target) VALUES($1,$2,$3)", [
      actor,
      action,
      target,
    ]);
  const cms = async () => {
    const data = (await db.query("SELECT * FROM cms WHERE id=1")).rows[0];
    if (!data)
      throw Object.assign(new Error("Catalog has not been initialized"), {
        statusCode: 503,
      });
    return data;
  };
  app.get("/api/health", async () => {
    await db.query("SELECT 1");
    return { ok: true };
  });
  app.get("/api/catalog", async () => {
    const c = await cms();
    return {
      revision: c.published_revision,
      catalog: publicSafe(c.published_catalog),
      content: publicSafe(c.published_content),
    };
  });
  // Preserve the existing synchronous bilingual catalog scripts and all their consumers.
  app.get("/js/data.js", async (_, reply) =>
    reply
      .type("application/javascript")
      .header("Cache-Control", "no-cache")
      .send(
        "window.BEHINTECK=" +
          JSON.stringify(publicSafe((await cms()).published_catalog)) +
          ";",
      ),
  );
  app.get("/js/datasets.js", async (_, reply) =>
    reply
      .type("application/javascript")
      .header("Cache-Control", "no-cache")
      .send("/* Catalog merged by the database-backed data.js route. */"),
  );
  const siteSource = await readFile(root + "behinteck/js/site.js", "utf8");
  const dictionaryStart = siteSource.indexOf("  var T = ") + 10,
    dictionaryEnd = siteSource.indexOf("\n\n  function t(", dictionaryStart);
  if (dictionaryStart < 10 || dictionaryEnd < 0)
    throw new Error("Site dictionary marker is missing");
  app.get("/js/site.js", async (_, reply) =>
    reply
      .type("application/javascript")
      .header("Cache-Control", "no-cache")
      .send(
        siteSource.slice(0, dictionaryStart) +
          JSON.stringify(publicSafe((await cms()).published_content)) +
          ";" +
          siteSource.slice(dictionaryEnd),
      ),
  );
  const dummy = await passwordHash(randomBytes(32).toString("hex"));
  app.post(
    "/api/auth/login",
    { config: { rateLimit: { max: 5, timeWindow: "15 minutes" } } },
    async (req, reply) => {
      const credentials = z
        .object({ email, password: z.string().min(1).max(256) })
        .strict()
        .parse(req.body);
      const admin = (
        await db.query("SELECT * FROM admins WHERE email=$1", [
          credentials.email,
        ])
      ).rows[0];
      const valid = await verifyPassword(
        credentials.password,
        admin?.password_hash || dummy,
      );
      if (!admin || !valid)
        return reply.code(401).send({ error: "Invalid credentials" });
      const token = randomBytes(32).toString("hex");
      await transaction(db, async (c) => {
        await c.query("DELETE FROM sessions WHERE expires_at<=now()");
        await c.query(
          "INSERT INTO sessions(token_hash,admin_id,expires_at) VALUES($1,$2,now()+interval '8 hours')",
          [hash(token), admin.id],
        );
        await audit(c, admin.id, "login", "session");
      });
      reply.setCookie(sessionCookie, token, {
        httpOnly: true,
        sameSite: "strict",
        secure: config.production,
        path: "/",
        maxAge: 28800,
      });
      return { email: admin.email, csrf: csrf(token, config.secret) };
    },
  );
  app.get("/api/auth/session", async (req) => auth(req));
  app.post("/api/auth/logout", async (req, reply) => {
    await auth(req);
    await db.query("DELETE FROM sessions WHERE token_hash=$1", [
      hash(req.cookies[sessionCookie] || ""),
    ]);
    reply.clearCookie(sessionCookie, {
      path: "/",
      httpOnly: true,
      sameSite: "strict",
      secure: config.production,
    });
    return { ok: true };
  });
  app.post("/api/admin/media", async (req, reply) => {
    let uploaded: Buffer | undefined;
    if (!req.isMultipart())
      return reply.code(415).send({ error: "Image multipart required" });
    for await (const part of req.parts()) {
      if (part.type !== "file" || part.fieldname !== "image" || uploaded)
        return reply.code(400).send({ error: "Upload exactly one image" });
      const bytes = await part.toBuffer();
      if (
        bytes.length > 5 * 1024 * 1024 ||
        !["image/png", "image/jpeg"].includes(fileType(bytes) || "")
      )
        return reply
          .code(400)
          .send({ error: "JPEG/PNG image up to 5 MB required" });
      try {
        uploaded = await sharp(bytes, { limitInputPixels: 40000000 })
          .rotate()
          .resize({
            width: 1200,
            height: 900,
            fit: "inside",
            withoutEnlargement: true,
          })
          .jpeg({ quality: 82 })
          .toBuffer();
      } catch {
        return reply.code(400).send({ error: "Image could not be decoded" });
      }
    }
    if (!uploaded || uploaded.length > 1048576)
      return reply.code(400).send({ error: "Image is too large or missing" });
    const id = randomUUID();
    await transaction(db, async (c) => {
      await c.query("INSERT INTO media(id,bytes,created_by) VALUES($1,$2,$3)", [
        id,
        uploaded,
        (req as any).admin.id,
      ]);
      await audit(c, (req as any).admin.id, "upload_public_image", id);
    });
    return { path: "uploads/" + id + ".jpg" };
  });
  app.get("/images/uploads/:filename", async (req, reply) => {
    const filename = String((req.params as any).filename);
    if (!/^[a-f0-9-]{36}\.jpg$/.test(filename))
      return reply.code(404).send({ error: "Not found" });
    const id = z.uuid().parse(filename.slice(0, -4)),
      image = (await db.query("SELECT bytes FROM media WHERE id=$1", [id]))
        .rows[0];
    if (!image) return reply.code(404).send({ error: "Not found" });
    return reply
      .type("image/jpeg")
      .header("Cache-Control", "public, max-age=31536000, immutable")
      .send(Buffer.from(image.bytes));
  });
  app.get("/api/admin/catalog", async () => {
    const c = await cms();
    return {
      revision: c.revision,
      publishedRevision: c.published_revision,
      catalog: c.draft_catalog,
      content: c.draft_content,
    };
  });
  app.put("/api/admin/catalog", async (req, reply) => {
    const body = z
      .object({
        revision: z.number().int().positive(),
        catalog: z.unknown(),
        content: contentSchema,
      })
      .strict()
      .parse(req.body);
    let catalog;
    try {
      catalog = validateCatalog(body.catalog);
    } catch (e) {
      return reply.code(400).send({ error: (e as Error).message });
    }
    return transaction(db, async (c) => {
      const updated = (
        await c.query(
          "UPDATE cms SET draft_catalog=$1,draft_content=$2,revision=revision+1,updated_at=now() WHERE id=1 AND revision=$3 RETURNING revision",
          [
            JSON.stringify(catalog),
            JSON.stringify(body.content),
            body.revision,
          ],
        )
      ).rows[0];
      if (!updated)
        return reply.code(409).send({
          error: "Draft changed in another session. Reload before saving.",
        });
      await audit(
        c,
        (req as any).admin.id,
        "save_draft",
        String(updated.revision),
      );
      return updated;
    });
  });
  app.post("/api/admin/catalog/publish", async (req, reply) => {
    const { revision } = z
      .object({ revision: z.number().int().positive() })
      .strict()
      .parse(req.body);
    return transaction(db, async (c) => {
      const state = (await c.query("SELECT * FROM cms WHERE id=1 FOR UPDATE"))
        .rows[0];
      if (state.revision !== revision)
        return reply
          .code(409)
          .send({ error: "Draft changed. Reload before publishing." });
      if (state.published_revision === revision) return { ok: true, revision };
      await c.query(
        "UPDATE cms SET published_catalog=draft_catalog,published_content=draft_content,published_revision=revision WHERE id=1",
      );
      await c.query(
        "INSERT INTO catalog_versions(revision,catalog,content,actor) VALUES($1,$2,$3,$4)",
        [
          revision,
          JSON.stringify(state.draft_catalog),
          JSON.stringify(state.draft_content),
          (req as any).admin.id,
        ],
      );
      await audit(c, (req as any).admin.id, "publish", String(revision));
      return { ok: true, revision };
    });
  });
  app.get("/api/admin/catalog/versions", async () => ({
    items: (
      await db.query(
        "SELECT revision,created_at FROM catalog_versions ORDER BY revision DESC LIMIT 50",
      )
    ).rows,
  }));
  app.get("/api/admin/catalog/versions/:revision", async (req, reply) => {
    const revision = z.coerce
      .number()
      .int()
      .positive()
      .parse((req.params as any).revision);
    const version = (
      await db.query(
        "SELECT revision,catalog,content,created_at FROM catalog_versions WHERE revision=$1",
        [revision],
      )
    ).rows[0];
    return version || reply.code(404).send({ error: "Not found" });
  });
  const pageQuery = (q: unknown) =>
    z
      .object({
        offset: z.coerce.number().int().min(0).max(1000000).default(0),
        limit: z.coerce.number().int().min(1).max(100).default(25),
      })
      .parse(q);
  app.get("/api/admin/submissions", async (req) => {
    const { offset, limit } = pageQuery(req.query);
    return {
      items: (
        await db.query(
          "SELECT id,reference,kind,status,created_at FROM submissions ORDER BY created_at DESC,id LIMIT $1 OFFSET $2",
          [limit, offset],
        )
      ).rows,
    };
  });
  app.get("/api/admin/submissions/:id", async (req, reply) => {
    const id = z.uuid().parse((req.params as any).id);
    const row = (
      await db.query(
        "SELECT id,reference,kind,status,payload,notes,created_at FROM submissions WHERE id=$1",
        [id],
      )
    ).rows[0];
    if (!row) return reply.code(404).send({ error: "Not found" });
    row.attachments = (
      await db.query(
        "SELECT id,name,mime,octet_length(bytes) AS size FROM attachments WHERE submission_id=$1",
        [id],
      )
    ).rows;
    return row;
  });
  app.patch("/api/admin/submissions/:id", async (req, reply) => {
    const id = z.uuid().parse((req.params as any).id),
      body = z
        .object({
          status: z.enum(["new", "in_progress", "closed", "spam"]),
          notes: z.string().max(4000),
        })
        .strict()
        .parse(req.body);
    return transaction(db, async (c) => {
      const rows = (
        await c.query(
          "UPDATE submissions SET status=$1,notes=$2,updated_at=now() WHERE id=$3 RETURNING id",
          [body.status, body.notes, id],
        )
      ).rows;
      if (!rows.length) return reply.code(404).send({ error: "Not found" });
      await audit(c, (req as any).admin.id, "update_submission", id);
      return { ok: true };
    });
  });
  app.delete("/api/admin/submissions/:id", async (req, reply) => {
    const id = z.uuid().parse((req.params as any).id);
    return transaction(db, async (c) => {
      const result = await c.query(
        "DELETE FROM submissions WHERE id=$1 RETURNING id",
        [id],
      );
      if (!result.rows.length)
        return reply.code(404).send({ error: "Not found" });
      await audit(c, (req as any).admin.id, "delete_submission", id);
      return { ok: true };
    });
  });
  app.get("/api/admin/attachments/:id", async (req, reply) => {
    const id = z.uuid().parse((req.params as any).id),
      file = (await db.query("SELECT * FROM attachments WHERE id=$1", [id]))
        .rows[0];
    if (!file) return reply.code(404).send({ error: "Not found" });
    return reply
      .header(
        "Content-Disposition",
        "attachment; filename*=UTF-8''" + encodeURIComponent(file.name),
      )
      .header("X-Content-Type-Options", "nosniff")
      .type("application/octet-stream")
      .send(Buffer.from(file.bytes));
  });
  app.get("/api/admin/newsletter", async (req) => {
    const { limit, offset } = pageQuery(req.query);
    return {
      items: (
        await db.query(
          "SELECT id,email,status,consent_at,created_at FROM newsletter ORDER BY created_at DESC,id LIMIT $1 OFFSET $2",
          [limit, offset],
        )
      ).rows,
    };
  });
  app.patch("/api/admin/newsletter/:id", async (req) => {
    const id = z.uuid().parse((req.params as any).id),
      { status } = z
        .object({ status: z.enum(["pending", "approved", "unsubscribed"]) })
        .strict()
        .parse(req.body);
    await transaction(db, async (c) => {
      await c.query("UPDATE newsletter SET status=$1 WHERE id=$2", [
        status,
        id,
      ]);
      await audit(c, (req as any).admin.id, "newsletter_status", id);
    });
    return { ok: true };
  });
  app.delete("/api/admin/newsletter/:id", async (req) => {
    const id = z.uuid().parse((req.params as any).id);
    await transaction(db, async (c) => {
      await c.query("DELETE FROM newsletter WHERE id=$1", [id]);
      await audit(c, (req as any).admin.id, "delete_newsletter", id);
    });
    return { ok: true };
  });
  app.get("/api/admin/audit", async (req) => {
    const { limit, offset } = pageQuery(req.query);
    return {
      items: (
        await db.query(
          "SELECT id,action,target,created_at FROM audit_log ORDER BY id DESC LIMIT $1 OFFSET $2",
          [limit, offset],
        )
      ).rows,
    };
  });
  app.post(
    "/api/newsletter",
    { config: { rateLimit: { max: 5, timeWindow: "1 hour" } } },
    async (req) => {
      const body = newsletterSchema.parse(req.body);
      await db.query(
        "INSERT INTO newsletter(id,email) VALUES($1,$2) ON CONFLICT(email) DO UPDATE SET status=CASE WHEN newsletter.status='unsubscribed' THEN 'pending' ELSE newsletter.status END,consent_at=now()",
        [randomUUID(), body.email],
      );
      return { ok: true, status: "request_recorded" }; // Not an email delivery/confirmation claim.
    },
  );
  const receive =
    (kind: "rfq" | "contact") => async (req: FastifyRequest, reply: any) => {
      const key = z.uuid().parse(req.headers["idempotency-key"]);
      let payload: any;
      const files: { id: string; name: string; mime: string; bytes: Buffer }[] =
        [];
      if (req.isMultipart()) {
        if (kind !== "rfq")
          return reply.code(415).send({ error: "JSON required" });
        for await (const part of req.parts()) {
          if (part.type === "field") {
            if (part.fieldname !== "payload" || payload !== undefined)
              return reply.code(400).send({ error: "Invalid multipart field" });
            try {
              payload = JSON.parse(String(part.value));
            } catch {
              return reply.code(400).send({ error: "Invalid payload JSON" });
            }
          } else {
            if (part.fieldname !== "files")
              return reply.code(400).send({ error: "Invalid file field" });
            const bytes = await part.toBuffer(),
              mime = fileType(bytes);
            const name = basename(part.filename.replace(/\\/g, "/"))
              .replace(/[\x00-\x1f\x7f]/g, "")
              .slice(0, 180);
            if (
              !mime ||
              !name ||
              part.mimetype !== mime ||
              !(
                (/\.pdf$/i.test(name) && mime === "application/pdf") ||
                (/\.png$/i.test(name) && mime === "image/png") ||
                (/\.jpe?g$/i.test(name) && mime === "image/jpeg")
              )
            )
              return reply.code(400).send({
                error: "Only matching PDF, PNG and JPEG files are allowed",
              });
            files.push({ id: randomUUID(), name, mime, bytes });
          }
        }
      } else payload = req.body;
      payload = (kind === "rfq" ? rfqSchema : contactSchema).parse(payload);
      const digest = hash(
        JSON.stringify({
          kind,
          payload,
          files: files.map((f) => ({
            name: f.name,
            mime: f.mime,
            hash: hash(f.bytes),
          })),
        }),
      );
      return transaction(db, async (c) => {
        const id = randomUUID(),
          reference =
            (kind === "rfq" ? "RFQ-" : "MSG-") +
            randomBytes(10).toString("hex").toUpperCase();
        const inserted = (
          await c.query(
            "INSERT INTO submissions(id,reference,kind,payload,idempotency_key,request_hash) VALUES($1,$2,$3,$4,$5,$6) ON CONFLICT(idempotency_key) DO NOTHING RETURNING reference",
            [id, reference, kind, JSON.stringify(payload), key, digest],
          )
        ).rows[0];
        if (!inserted) {
          const existing = (
            await c.query(
              "SELECT reference,request_hash FROM submissions WHERE idempotency_key=$1",
              [key],
            )
          ).rows[0];
          if (existing.request_hash !== digest)
            return reply
              .code(409)
              .send({ error: "Idempotency key was used for another request" });
          return { reference: existing.reference, stored: true };
        }
        for (const f of files)
          await c.query(
            "INSERT INTO attachments(id,submission_id,name,mime,bytes) VALUES($1,$2,$3,$4,$5)",
            [f.id, id, f.name, f.mime, f.bytes],
          );
        reply.code(201);
        return { reference, stored: true };
      });
    };
  app.post(
    "/api/rfqs",
    { config: { rateLimit: { max: 10, timeWindow: "1 hour" } } },
    receive("rfq"),
  );
  app.post(
    "/api/contact",
    { config: { rateLimit: { max: 10, timeWindow: "1 hour" } } },
    receive("contact"),
  );
  const adminCsp =
    "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'";
  app.get("/admin", async (_, reply) => reply.redirect("/admin/"));
  app.get("/admin/:file", async (req, reply) => {
    const file = (req.params as any).file;
    if (!["admin.js", "admin.css"].includes(file))
      return reply.code(404).send({ error: "Not found" });
    return reply
      .header("Content-Security-Policy", adminCsp)
      .type(file.endsWith(".js") ? "application/javascript" : "text/css")
      .send(await readFile(root + "backend/admin/" + file, "utf8"));
  });
  app.get("/admin/", async (_, reply) =>
    reply
      .header("Content-Security-Policy", adminCsp)
      .type("text/html")
      .send(await readFile(root + "backend/admin/index.html", "utf8")),
  );
  // Trusted configuration, never the request Host header, owns canonical URLs.
  const publicSite = siteBase(config.siteUrl || config.origins[0]);
  if (new URL(publicSite).pathname !== "/")
    throw new Error(
      "Backend SITE_URL must use the site root; use a root-domain deployment",
    );
  const seoTemplates = Object.fromEntries(
    await Promise.all(
      seoPages.map(async (page) => [
        page,
        await readFile(root + "behinteck/" + page + ".html", "utf8"),
      ]),
    ),
  );
  const publicHtml =
    (page: string, fixedLanguage?: Language, id?: string) =>
    async (req: FastifyRequest, reply: any) => {
      const query = req.query as Record<string, string>;
      const lang: Language =
        fixedLanguage || (query.lang === "en" ? "en" : "fa");
      const c = await cms();
      const result = renderSeo(seoTemplates[page], {
        page,
        lang,
        id: id || query.id,
        localized: !!fixedLanguage,
        catalog: publicSafe(c.published_catalog),
        content: publicSafe(c.published_content),
        siteUrl: publicSite,
      });
      return reply
        .code(result.missing ? 404 : 200)
        .type("text/html")
        .header("Cache-Control", "no-cache")
        .header("Content-Language", lang)
        .send(result.html);
    };
  app.get("/robots.txt", async (_, reply) =>
    reply.type("text/plain").send(robots(publicSite)),
  );
  app.get("/sitemap.xml", async (_, reply) =>
    reply
      .type("application/xml")
      .header("Cache-Control", "no-cache")
      .send(sitemap(publicSafe((await cms()).published_catalog), publicSite)),
  );
  app.get("/", publicHtml("index"));
  for (const page of seoPages) app.get("/" + page + ".html", publicHtml(page));
  for (const language of ["fa", "en"] as Language[]) {
    app.get("/" + language + "/", publicHtml("index", language));
    app.get("/" + language + "/:file", async (req, reply) => {
      const file = (req.params as any).file;
      const page = file.replace(/\.html$/, "");
      if (!file.endsWith(".html") || !seoPages.includes(page))
        return reply
          .code(404)
          .header("X-Robots-Tag", "noindex")
          .send({ error: "Not found" });
      return publicHtml(page, language)(req, reply);
    });
    app.get("/" + language + "/:kind/:id/", async (req, reply) => {
      const { kind, id } = req.params as any;
      if (!["product", "grade", "standard", "industry"].includes(kind))
        return reply
          .code(404)
          .header("X-Robots-Tag", "noindex")
          .send({ error: "Not found" });
      return publicHtml(kind, language, id)(req, reply);
    });
  }
  await app.register(staticFiles, {
    root: root + "behinteck",
    prefix: "/",
    index: ["index.html"],
    dotfiles: "deny",
  });
  return app;
}
