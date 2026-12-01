# Agent instructions

TanStack Start app on Nitro (bun preset), Postgres + Drizzle, Better Auth. UI copy is French, code and
comments English.

## Commands

Type `make` (the Makefile puts `./node_modules/.bin` first, so the repo's Vite+ wins). `make init` once,
`make dev` to work, `make verify` (the pre-push hook runs it, then e2e), `make e2e` for UI changes, `stack-conformity .`
(dotfiles) before production. Never `npm`/`npx`; `vp add`, `vpx`.

## Rules

- **Env**: read `process.env` only in `src/lib/server/env.ts` (zod). Add a variable there, in
  `.env.example` and in the DEPLOY.md table, with the same name. Build-time variables (`vite.config.ts`,
  the Dockerfile `ARG`s) and the Sentry bootstrap (`src/instrument.server.ts`) are the exceptions: they
  read `process.env` themselves.
- **Database**: Postgres only (postgres-js). Schema in `src/lib/db/schema.ts`; every change ships with a
  migration from `make db-generate NAME=<slug>`. Never `drizzle-kit push` against a shared database.
- **Auth**: Better Auth in `src/lib/auth.ts`; never import it from browser code (use
  `src/lib/auth-client.ts`). Public auth forms send a Turnstile token (`useCaptcha`, endpoint in
  `CAPTCHA_ENDPOINTS`); a siteverify outage answers 503 (`/api/auth/$`). Rate limits per client IP live in
  Postgres (`authRateLimitRules`). Protected routes check the session in `beforeLoad` through a server
  function; `tests/e2e/session-forgery.e2e.ts` proves a forged cookie opens neither.
- **Retention**: every period lives in `src/lib/retention.ts`, read by the privacy policy and the purges
  (`purge:retention`, daily). New personal data gets a constant, a purge and a line in the policy.
- **Files**: `src/lib/server/storage.ts` only. Keys are validated; the bucket is private, serve files
  through a session-checked route.
- **E-mail**: `sendEmail` in `src/lib/server/email.ts`; tests read `storage/e2e/_outbox`.
- **Legal**: identity and sub-processors in `src/content/legal/site.ts`. Fill the `[bracketed]`
  placeholders of `PROCESSORS`; keep `HOSTING` accurate (`stack-conformity` checks it).
- **UI**: shadcn primitives in `src/components/ui` (add with `vpx shadcn@latest add`), `cn` from npm
  `cn`. Fix every `shadcn/*` and `anti-slop/*` lint error; never suppress.
- **Tests**: e2e first (`tests/e2e/*.e2e.ts`, tag agent tests `agent`). Vitest only for logic e2e cannot
  reach cheaply; list the failure modes first.
  No test covers Cloudflare Turnstile over the network (token refused, siteverify down, widget challenge):
  they were removed on purpose (network-bound); check them by hand. Offline boot-env guards stay
  (`tests/turnstile-keys.test.ts`). The e2e suite keeps a local siteverify stand-in
  (`tests/e2e/siteverify.ts`) and serves the widget script itself (`tests/e2e/fixtures.ts`: browser specs
  import `test` from there), so the auth flows never reach Cloudflare.
- **Test state**: test files share a worker (`isolate: false`). `tests/support/setup.ts` runs after each
  file and resets real timers, mocks, global and env stubs, the cached parsed env (`resetEnvCache`) and
  the module registry. A test still restores what that does not cover: `process.env` written directly
  instead of `vi.stubEnv`, globals assigned instead of `vi.stubGlobal`, module-level caches other than
  the env (add a reset helper next to the cache and call it from the setup file), rendered DOM trees (a
  DOM test unmounts them and empties `document.body`), and any server, pool or container it opens.
- **Versions**: exact or caret ranges, never `latest`. Conventional commits.
