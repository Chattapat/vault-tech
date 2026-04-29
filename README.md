# Vault-tech

A finance media outlet for the AI era — covering AI-related equities, earnings, and sector analysis with a developer-first aesthetic. Built with Next.js 16 and Sanity v5.

> Full planning docs (requirements, design system, work plan) live in
> `Obsidian Vault/Vault-tech/` on the maintainer's machine.

## Stack

- **Next.js 16** (App Router, RSC, Turbopack)
- **TypeScript** strict
- **Tailwind CSS v4** with CSS-variable tokens (`--vt-*`)
- **Sanity v5** — embedded Studio at `/studio`
- **next-sanity** v12, `@portabletext/react` v6
- **Plausible** analytics (cookieless, opt-in)
- **Beehiiv** newsletter (env-gated; falls back to demo mode)
- **Vercel** for hosting (recommended)

## Local development

```bash
nvm use                # Node 24.x LTS via .nvmrc
npm install
cp .env.local.example .env.local   # then fill in real values
npm run dev            # http://localhost:3000
```

Other scripts:

```bash
npm run build          # production build
npm run start          # serve the production build
npm run typecheck      # tsc --noEmit
npm run lint
npm run format         # prettier --write
node scripts/build-pixel-art.mjs   # regenerate /public/pixel/*.svg
node scripts/seed-sanity.mjs       # seed categories + siteSettings (needs Sanity creds)
```

## Environment variables

See `.env.local.example` for the full list. The site builds without any env vars (placeholder dataset, demo-mode newsletter), so you can run `npm run dev` immediately after install. Wire in real values before deploying.

| Var | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | yes (prod) | Sanity project — get one at https://sanity.io/manage |
| `NEXT_PUBLIC_SANITY_DATASET` | yes | usually `production` |
| `NEXT_PUBLIC_SANITY_API_VERSION` | yes | e.g. `2026-01-01` |
| `SANITY_API_READ_TOKEN` | for previews | viewer token from Sanity |
| `SANITY_API_WRITE_TOKEN` | for seeding | editor token from Sanity (used only by `scripts/seed-sanity.mjs`) |
| `SANITY_REVALIDATE_SECRET` | yes | shared secret for `/api/revalidate` webhook |
| `NEXT_PUBLIC_SITE_URL` | yes (prod) | canonical site URL, e.g. `https://vault-tech.com` |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | optional | analytics domain — leave blank to disable |
| `BEEHIIV_API_KEY` | optional | newsletter — see Beehiiv → Settings → Integrations |
| `BEEHIIV_PUBLICATION_ID` | optional | publication ID from Beehiiv |
| `RESEND_API_KEY` | optional | reserved for transactional email |

## Deployment — Vercel

The fastest path:

1. Sign in at https://vercel.com with the GitHub account that owns this repo.
2. **Add New → Project → Import** `Chattapat/vault-tech`.
3. Framework auto-detects as **Next.js**. Leave defaults.
4. Add the env vars from the table above (at minimum: Sanity ones + `NEXT_PUBLIC_SITE_URL`).
5. Deploy. Subsequent pushes to `main` redeploy automatically.

Alternative — Vercel CLI from this directory:

```bash
npm i -g vercel
vercel login
vercel              # preview deploy
vercel --prod       # promote to production
```

`vercel.json` already pins region (iad1) and sets security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).

## Sanity setup

1. Sign in at https://sanity.io/manage and **Create new project**.
2. Note the `projectId` and create a `production` dataset.
3. Copy the values into `.env.local`:
   ```
   NEXT_PUBLIC_SANITY_PROJECT_ID=xxxxxxxx
   NEXT_PUBLIC_SANITY_DATASET=production
   ```
4. Create an editor API token: Sanity manage → API → Tokens → **Add API token** with **Editor** permissions. Save as `SANITY_API_WRITE_TOKEN` in `.env.local` (do NOT commit it).
5. Seed the locked categories + site settings:
   ```bash
   node scripts/seed-sanity.mjs
   ```
6. Restart `npm run dev` and visit `/studio` — the Studio is now live.

For the production webhook (auto-revalidate on publish):

1. In Sanity → API → **Webhooks**, create a webhook to `POST {SITE_URL}/api/revalidate?secret={SANITY_REVALIDATE_SECRET}`.
2. Filter (GROQ): `_type in ["post","category","author","tag","page","siteSettings"]`
3. Projection: `{ _type, "slug": slug.current }`

## Routes

- `/` — home (featured + per-category strips)
- `/[category]` — five locked slugs: `ai-equities`, `earnings`, `sectors`, `macro`, `themes-etfs`
- `/article/[slug]` — article with full PortableText body, JSON-LD, per-post OG image
- `/author/[slug]`, `/tag/[slug]`, `/search?q=`
- `/studio` — Sanity Studio (embedded)
- `/dev/design` — design system showcase (noindex)
- `/sitemap.xml`, `/robots.txt`, `/rss.xml`, `/api/revalidate`, `/api/newsletter`

## License

UNLICENSED — private to the maintainer until decided.
