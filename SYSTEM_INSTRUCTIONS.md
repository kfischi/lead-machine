# Business OS Template — System Instructions

These rules govern every code change to this repository. All contributors and AI assistants must respect them without exception.

## Stack
- **Next.js 16** (App Router, Node runtime)
- **TypeScript** strict mode
- **Tailwind CSS** with logical properties
- **Framer Motion** for animations
- **Shadcn/UI** for base components
- **next-intl v4** for i18n (Hebrew-first, RTL/LTR)
- **next/font** — Heebo + Assistant variable fonts

## Iron Rules

### 1. `proxy.ts`, NOT `middleware.ts`
In Next.js 16 the middleware file was renamed to `proxy.ts`. The exported function must be called `proxy` (or default export of `createMiddleware`). **Never create or import `middleware.ts`** — it is deprecated and will break locale routing.

### 2. Async params everywhere
Any layout or page that receives `params` must `await` them:
```ts
const { locale } = await params;
```
Never destructure params synchronously — it will break static rendering in Next.js 16.

### 3. Zero client-side secrets
API keys, webhook URLs, and any secret must live in server-side env vars only. Never prefix them with `NEXT_PUBLIC_`. Client components always call internal Route Handlers (`/api/...`), which call external services.

### 4. Node runtime — no static export
Do NOT add `output: 'export'` to `next.config.ts`. Route Handlers require Node runtime.

### 5. RTL/LTR — Logical Properties only
**Forbidden:** `left`, `right`, `ml-*`, `mr-*`, `pl-*`, `pr-*`, `text-left`, `text-right`.
**Required:** `start`, `end`, `ms-*`, `me-*`, `ps-*`, `pe-*`, `text-start`, `text-end`, `padding-inline`, `margin-inline`.
The `<html>` element must always have `dir={locale === 'he' ? 'rtl' : 'ltr'}`.

### 6. Vertical config is the only swap
To create a new vertical (e.g., accountants, doctors), duplicate `src/config/vertical/lawyers.ts`, change the values, and point `src/app/[locale]/page.tsx` to the new config. Do not hardcode copy or schema types inside components.

### 7. Forbidden dependencies
- Supabase
- Twenty CRM
- Evolution API
- Any direct CRM SDK — CRM is accessed only via n8n webhooks.

### 8. n8n is the only integration bus
The Next.js app speaks only to n8n webhooks. n8n speaks to Perfex CRM, email, SMS, etc. This separation makes vertical swapping and CRM migration trivial.

### 9. TypeScript types for all external calls
Every external API interaction (n8n, Cloudinary, Claude) must have typed request and response interfaces. No `any` in service layer files.

### 10. Turbopack is default
Do not add `webpack` configuration. Turbopack is the default dev bundler.

## Directory Map
```
src/
  app/[locale]/            # Pages — all params must be awaited
  components/ui/           # Shadcn base components
  components/sections/     # Hero, Services, About, Contact — driven by vertical config
  components/ai/           # ChatBot (client component)
  components/legal/        # CookieConsent
  config/vertical/         # ← ONLY file that changes per vertical
  lib/                     # seo-config.ts, cloudinary.ts, ai-helper.ts
  services/                # n8n.ts (typed webhook client)
  i18n/                    # routing.ts, request.ts
  proxy.ts                 # next-intl middleware (NOT middleware.ts)
messages/                  # he.json (default), en.json
docker/                    # docker-compose.yml for n8n
n8n/                       # workflow blueprints (JSON)
.env.example               # All required env vars
```

## Adding a New Vertical — Checklist
1. Copy `src/config/vertical/lawyers.ts` → `src/config/vertical/<new>.ts`
2. Fill in `VerticalConfig` fields
3. Update `messages/he.json` and `messages/en.json` with new keys
4. Change the import in `src/app/[locale]/page.tsx`
5. Update `chatSystemPrompt` for the new domain
6. Run `npm run build` — must pass with zero errors

## Deployment Notes
- Requires Node.js 20+ (tested on 22 LTS)
- Set all env vars from `.env.example` before deploying
- Cookie consent blocks analytics scripts until user accepts
- Accessibility statement must be kept current (Israeli Standard IS-5568)
