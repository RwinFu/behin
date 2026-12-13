import {
  randomBytes,
  scrypt as scryptCallback,
  timingSafeEqual,
  createHash,
  createHmac,
} from "node:crypto";
import { z } from "zod";
import sanitizeHtml from "sanitize-html";
const scrypt = (password: string, salt: string): Promise<Buffer> =>
  new Promise((resolve, reject) =>
    scryptCallback(
      password,
      salt,
      64,
      { N: 32768, maxmem: 64 * 1024 * 1024 },
      (error, key) => (error ? reject(error) : resolve(key)),
    ),
  );
export const hash = (s: string | Buffer) =>
  createHash("sha256").update(s).digest("hex");
export const csrf = (token: string, secret: string) =>
  createHmac("sha256", secret).update(token).digest("hex");
export function equal(a: string, b: string) {
  const x = Buffer.from(a),
    y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}
export async function passwordHash(password: string) {
  const salt = randomBytes(16).toString("hex");
  const key = await scrypt(password, salt);
  return salt + ":" + key.toString("hex");
}
export async function verifyPassword(password: string, stored: string) {
  const [salt, key] = stored.split(":");
  const actual = await scrypt(password, salt);
  return equal(actual.toString("hex"), key);
}
export const email = z
  .email()
  .max(254)
  .transform((v) => v.trim().toLowerCase());
const text = (max = 200) => z.string().trim().min(1).max(max);
const base = {
  name: text(120),
  email,
  phone: text(60),
  company: z.string().trim().max(160).default(""),
  language: z.enum(["fa", "en"]),
  consent: z.literal(true),
  website: z.literal("").default(""),
};
export const rfqSchema = z
  .object({
    ...base,
    category: z.enum(["ti", "al", "ni", "ss", "cu", "other"]),
    grade: z.string().trim().max(200).default(""),
    quantity: z.number().positive().max(1e12),
    unit: z.enum(["kg", "m", "pcs", "ton"]),
    details: z.string().trim().max(12000).default(""),
  })
  .strict();
export const contactSchema = z
  .object({ ...base, subject: text(160), message: text(12000) })
  .strict();
export const newsletterSchema = z
  .object({
    email,
    consent: z.literal(true),
    website: z.literal("").default(""),
  })
  .strict();
export const collections = [
  "products",
  "grades",
  "standards",
  "industries",
  "families",
  "alloys",
  "grade_reference",
  "standards_master",
];
export const contentSchema = z
  .object({
    fa: z.record(
      z
        .string()
        .regex(/^[a-zA-Z0-9_]+$/)
        .refine((k) => !["__proto__", "prototype", "constructor"].includes(k)),
      z.string().max(8000),
    ),
    en: z.record(
      z
        .string()
        .regex(/^[a-zA-Z0-9_]+$/)
        .refine((k) => !["__proto__", "prototype", "constructor"].includes(k)),
      z.string().max(8000),
    ),
  })
  .strict();
export function validateCatalog(value: unknown): Record<string, any[]> {
  const data = z
    .record(z.string(), z.array(z.record(z.string(), z.unknown())).max(1000))
    .parse(value);
  if (
    Object.keys(data).some((k) => !collections.includes(k)) ||
    collections.some((k) => !data[k])
  )
    throw new Error("Invalid catalog collections");
  const inspect = (v: any, depth = 0) => {
    if (depth > 10) throw new Error("Catalog nesting limit");
    if (typeof v === "string" && v.length > 12000)
      throw new Error("Catalog string too long");
    if (v && typeof v === "object")
      for (const [k, item] of Object.entries(v)) {
        if (
          ["__proto__", "prototype", "constructor"].includes(k) ||
          /^(price|pricing|supplier)/i.test(k)
        )
          throw new Error("Unsupported catalog field");
        if (["id", "color", "img", "image", "url"].includes(k)) {
          if (typeof item !== "string")
            throw new Error("Invalid catalog attribute");
          if (k === "id" && !/^[a-zA-Z0-9_-]{1,80}$/.test(item))
            throw new Error("Invalid ID");
          if (k === "color" && !/^#[a-fA-F0-9]{6}$/.test(item))
            throw new Error("Invalid color");
          if (
            ["img", "image"].includes(k) &&
            !/^(products|uploads)\/[a-zA-Z0-9_-]+\.(jpg|png|webp)$/.test(item)
          )
            throw new Error("Use existing local product image paths");
          if (k === "url" && !/^https:\/\/[a-zA-Z0-9][^\s"'<>`]*$/.test(item))
            throw new Error("Only HTTPS reference URLs allowed");
        }
        inspect(item, depth + 1);
      }
  };
  inspect(data);
  for (const key of [
    "products",
    "grades",
    "standards",
    "industries",
    "families",
  ]) {
    const ids = data[key].map((v) => v.id);
    if (
      ids.some((id) => typeof id !== "string") ||
      new Set(ids).size !== ids.length
    )
      throw new Error("Missing/duplicate IDs: " + key);
  }
  const fields: Record<string, string[]> = {
    products: [
      "name",
      "fa",
      "cat",
      "cat_fa",
      "img",
      "std",
      "dims",
      "desc_en",
      "desc_fa",
      "status",
    ],
    grades: [
      "code",
      "fa",
      "designation",
      "uns",
      "type",
      "composition",
      "apps_en",
      "apps_fa",
      "heat",
      "color",
    ],
    standards: ["code", "title", "fa", "scope", "scope_fa", "edition", "note"],
    families: ["name", "fa", "tag", "image"],
    industries: ["name", "fa", "icon", "desc_fa"],
  };
  for (const [collection, required] of Object.entries(fields))
    for (const item of data[collection])
      for (const key of required)
        if (typeof item[key] !== "string")
          throw new Error(collection + "." + key + " must be text");
  for (const g of data.grades) {
    for (const key of ["density", "uts", "ys", "elong"])
      if (
        typeof g[key] !== "number" ||
        !Number.isFinite(g[key]) ||
        g[key] < 0 ||
        (key === "density" && g[key] === 0)
      )
        throw new Error("Grade " + key + " must be a valid reference number");
    if (
      !Array.isArray(g.stds) ||
      g.stds.some((v: any) => typeof v !== "string")
    )
      throw new Error("Grade stds must be a text array");
  }
  for (const s of data.standards)
    if (!Array.isArray(s.products))
      throw new Error("Standard products must be an array");
  for (const i of data.industries)
    if (!Array.isArray(i.grades) || !Array.isArray(i.stds))
      throw new Error("Application grades/stds must be arrays");
  const grades = new Set(data.grades.map((g) => g.id)),
    families = new Set(data.families.map((f) => f.id)),
    products = new Set(data.products.map((p) => p.id));
  for (const p of data.products) {
    if (
      !p.name ||
      !p.fa ||
      !p.img ||
      !families.has(p.family) ||
      !Array.isArray(p.grades) ||
      p.grades.some(
        (g: any) =>
          typeof g !== "string" || (g.startsWith("GRD-") && !grades.has(g)),
      )
    )
      throw new Error(
        "Product name, image, family or grade reference is invalid",
      );
  }
  for (const standard of data.standards)
    if (
      Array.isArray(standard.products) &&
      standard.products.some((id: any) => !products.has(id))
    )
      throw new Error("Standard product reference is invalid");
  for (const industry of data.industries)
    if (
      Array.isArray(industry.grades) &&
      industry.grades.some(
        (id: any) =>
          typeof id !== "string" || (id.startsWith("GRD-") && !grades.has(id)),
      )
    )
      throw new Error("Application grade reference is invalid");
  for (const f of data.families)
    if (
      !Array.isArray(f.products) ||
      f.products.some((id: any) => !products.has(id))
    )
      throw new Error("Family product reference is invalid");
  return data;
}
// All public legacy renderers consume this sanitized projection, not raw CMS JSON.
export function publicSafe(value: any): any {
  if (typeof value === "string" && !/[<>]/.test(value))
    return value.replace(/"/g, "&quot;").replace(/`/g, "&#96;");
  if (typeof value === "string")
    return sanitizeHtml(value, {
      allowedTags: [
        "strong",
        "b",
        "em",
        "i",
        "br",
        "span",
        "p",
        "ul",
        "ol",
        "li",
        "sup",
        "sub",
      ],
      allowedAttributes: {},
      textFilter: (t) =>
        t.replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/`/g, "&#96;"),
    });
  if (Array.isArray(value)) return value.map(publicSafe);
  if (value && typeof value === "object")
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, publicSafe(v)]),
    );
  return value;
}
export function fileType(bytes: Buffer): string | null {
  if (bytes.subarray(0, 5).toString() === "%PDF-") return "application/pdf";
  if (
    bytes.length >= 8 &&
    bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
  )
    return "image/png";
  if (
    bytes.length >= 3 &&
    bytes[0] === 255 &&
    bytes[1] === 216 &&
    bytes[2] === 255
  )
    return "image/jpeg";
  return null;
}
