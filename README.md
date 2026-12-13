# BEHINTECH

Bilingual Persian/English alloy catalog, interactive 3D weight calculator, and an optional database-backed operations/CMS service.

- **Website:** `behinteck/` — preserve the existing light/navy design, photographs and selection tools.
- **Backend:** `backend/` — Node.js 22, TypeScript, Fastify, PostgreSQL 16; authenticated management panel at `/admin/`.
- **Deployment/runbook:** [راهنمای راه‌اندازی و انتقال به سرور](docs/backend-deployment.md).
- **Review history:** [Engineer feedback](docs/engineer-feedback.md).

## Local full-stack setup (Docker)

```sh
node scripts/setup-env.cjs --local
docker compose up --build -d
# Create an administrator using a private password file, per the runbook.
```

The site/API share `http://localhost:3000`; API calls use relative URLs. PostgreSQL has no published TCP port. The root `.env` generator refuses overwrites and never prints secrets. Production uses the same application/container with a domain, HTTPS and independent generated credentials.

GitHub Pages still serves the static fallback only; merging code does **not** deploy PostgreSQL or an API. Static pages never fabricate form success when the API is unavailable. Production hosting/domain provisioning, email service, backup storage and operational/legal review remain operator responsibilities.

## Search and bilingual publishing

[راهنمای SEO و تغییر دامنه](docs/seo.md): the Pages workflow builds `build/seo-site/` with crawlable Persian/English HTML, real product/grade/standard/application routes, canonical/hreflang, social metadata, JSON-LD, sitemap and index controls. Deploy that generated directory, not the raw source folder, for static SEO output. The PostgreSQL service renders the same metadata/content from published CMS records at request time. Set the canonical `SITE_URL` deliberately when changing hosts. No ranking or rich-result guarantee is implied.
