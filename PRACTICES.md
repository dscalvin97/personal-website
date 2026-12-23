# Practices

Working reference for calvin.makes.fyi and any future personal/shop site.
Established 2026-12-23 from the project analysis, the bundled Next.js 16 docs,
OWASP guidance, and the repository research recorded at the bottom of this file.

Read this before changing code, content, CI, or the CMS. Project-specific
rules override general advice when they conflict.

Hard constraints for this project:

- Locked visual direction: neo-brutalist terminal, hand-written CSS, no UI
  component library. The spec lives in `discussions/2026-10-23-*`.
- Static export (`output: "export"`) to `out/`, deployed by rsync/nginx.
- Every visible string comes from `content/*.json` via Decap CMS.
- No WebGL in the main UI. three.js stays for isolated demos only.
- `main` deploys. CMS edits land on `content` and are promoted deliberately.

---

## 1. Personal website principles

A personal site has one job: let a stranger decide, in under a minute, who you
are, what you can do, and how to reach or hire you.

- **Lead with identity and proof.** Name, role, location, one concrete claim,
  then evidence. Avoid abstract taglines that could belong to anyone.
- **One primary audience path per page.** Recruiter: CV in one click from any
  page. Client/collaborator: work and contact. Reader: writing or craft.
- **Keep the information architecture small.** Four or five destinations,
  every route reachable from nav or the home index, no orphans, no dead links.
  If a page is retired, leave a semantic stub with a canonical target.
- **Show, don't claim.** Real projects, real links, real dates. No invented
  metrics, clients, testimonials, or availability.
- **Make contact trivial.** `mailto:`, copy-email, LinkedIn, GitHub. A contact
  link that requires a form with a server is a downgrade for a static site.
- **Performance is part of the design.** Static HTML, self-hosted fonts,
  minimal client JS, no layout shift. Test on a mid-range phone, not a laptop.
- **Accessibility is non-negotiable.** Keyboard paths, visible focus, contrast,
  reduced motion, alt text, landmarks, one `h1` per page.
- **Be honest about privacy.** Collect nothing by default. If analytics exist,
  prefer cookieless, disclose them, and don't claim "no trackers" while a
  tracker runs.
- **Own your identity.** Custom domain, stable URLs, canonical tags, per-page
  titles/descriptions, an OG image, and a sitemap. Don't rent your presence
  from a platform you can't export.
- **Plan for maintenance.** Update the CV, the `updatedAt` stamp, and the
  dependency set on a schedule. A portfolio with 2026 content in 2028 reads
  worse than no portfolio.
- **Have a security contact.** A `security.txt` or a visible email is enough
  for a personal site.
- **Don't over-engineer.** No database, auth, or server for content that can be
  static JSON. Add infrastructure only when it removes a real friction.

## 2. Personal shop principles

For a one-person shop selling digital goods (patterns, templates, assets):

- **Never touch card data.** Use a hosted checkout (Gumroad here) and link to
  it. The payment provider owns PCI scope. Do not add a card form, even a
  "simple" one, without a serious reason and a gateway's hosted fields.
- **One product page per product.** It must answer: what it is, what you get
  (files/format), who it is for (skill level), materials/tools/size, price,
  preview, license, refund policy, and how delivery works.
- **Price is visible before the handoff.** A price revealed only on the
  external checkout feels like bait. Show currency and what is included.
- **Trust signals must be real.** Real photos/renders, real author identity,
  real support email. No fake urgency, fake reviews, or invented sales counts.
- **External checkout links** get `target="_blank"` plus
  `rel="noopener noreferrer"`, and should be distinguishable from internal
  links.
- **Digital delivery** needs a license, a version/date, a support address, and
  a refund policy. PDFs should be small, accessible, and named sanely.
- **Consent for email.** A purchase is not newsletter consent. Keep the two
  separate.
- **Measure outbound intent, not people.** If you track "buy" clicks, use a
  cookieless event with no personal data.
- **If a cart/backend ever appears:** validate prices server-side, verify
  gateway webhooks by signature, make fulfillment idempotent, and never trust
  the return URL. Until then, Gumroad is the boundary and this site stores
  nothing.
- **Accessibility for shopping**: descriptive link text ("Browse patterns on
  Gumroad", not "click here"), image alt, keyboard-operable controls, and
  readable prices.
- **Legal basics**: your name/business identity, contact, terms, privacy, and
  the license are reachable from the shop surface.

## 3. Web engineering essentials

### Content and HTML

- Semantic elements first: `header`, `nav`, `main`, `section` with a heading,
  `footer`, `article`, `address`, `time`.
- One `h1` per page, no skipped heading levels, landmarks not duplicated with
  ARIA where native semantics exist.
- Every interactive control is a real `<a>` or `<button>`, not a clickable
  `div`, and has an accessible name.
- Content must be understandable without JavaScript. JS enhances; it should
  not be the only way to read the page.
- Internal links use the framework's `Link`; external links open the same tab
  unless there is a reason, and always `rel="noopener noreferrer"`.

### Responsive and resilient

- Mobile-first. Check 320, 375, 768, 1024, 1440 widths, 200% zoom, 400% zoom,
  and long/large text settings.
- No fixed heights around text. Let content reflow instead of clipping.
- Test long names, empty lists, huge numbers, and missing fields.
- Respect `prefers-reduced-motion`, `prefers-contrast`, and `forced-colors`.

### Performance (Core Web Vitals)

Budgets for this project:

- LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 at p75.
- Per-route JS: keep the shared baseline in check; no new dependency without
  measuring gzip cost. Current home payload is ~145–150 KB gz.
- CSS: stay under the current ~8 KB gz unless the design requires more.
- Fonts: two families max, self-hosted with `next/font`, only used weights and
  subsets, `display: swap`.

Rules:

- Only animate `transform` and `opacity`; never `transition: all`.
- Images need intrinsic dimensions or `aspect-ratio`; lazy-load below the
  fold; `fetchpriority="high"` for the LCP image; modern formats.
- Prefer CSS over JS for predetermined animation; use the compositor.
- No long tasks on load. Third-party scripts must be deferred and justified.
- Measure before and after with Lighthouse plus field data, not vibes.

### Motion

- Ask frequency first: 100+/day → no animation; occasional → standard; rare →
  delight allowed.
- Entering elements use ease-out; on-screen movement ease-in-out; hover/color
  `ease`; constant motion `linear`. Never `ease-in` for UI entrances.
- UI durations stay under ~300ms; modals/drawers up to 500ms.
- No `scale(0)` entrances; start around `scale(0.95)` with opacity.
- Stagger 30–80ms; never block interaction while staggering.
- Prefer transitions over keyframes for interruptible UI.
- No infinite loop without a pause control and a reduced-motion kill path.
- Never animate keyboard-initiated actions (command palette, shortcuts).

### CSS

- Tokens, not magic values. This project uses Tailwind v4 `@theme` in
  `app/globals.css`.
- Watch for self-referential custom properties; a theme token must not be
  defined in terms of itself.
- Component classes belong in `@layer components` so utilities can override.
- Prefer logical properties (`margin-inline`, `padding-block`) for future RTL.
- Use `@supports` for progressive effects (`animation-timeline`, `@property`,
  `@starting-style`).
- Check contrast from rendered pixels, not palette hexes alone.

### JavaScript and TypeScript

- `strict` is on; don't weaken it. Avoid `any` and double casts.
- Client components only where state, effects, or browser APIs exist. Push
  `"use client"` to the smallest interactive boundary.
- Never put secrets, tokens with privileges, or unused personal data in a
  client bundle. `NEXT_PUBLIC_*` is public forever.
- Every effect with a listener or timer cleans it up.
- Handle empty/error states; don't let CMS-shaped data crash a page.
- Validate external content at the boundary (Zod or equivalent), then trust it.

### Content model

- One source of truth per string. CMS fields must be wired to something that
  renders, or deleted.
- Required fields plus defaults. Validate JSON at build time.
- Repeated entities (roles, education, products) are folder collections, not
  arrays that grow unbounded.
- HTML fields are a trust boundary: only trusted editors, and sanitize if that
  ever stops being true.

### Testing and review

- CI on every pull request: install, typecheck, build. A deploy-only workflow
  is not enough.
- Unit-test data transforms and preview merging.
- Playwright smoke test: every route returns 200, has one `h1` and one `main`,
  no console errors, all internal links resolve.
- `axe` (Playwright) on each route; manual keyboard pass for new UI.
- Visual check at 375 and 1440 for layout changes.
- Link-check external links on a schedule, not in the critical path.

### Observability and docs

- Umami for page views; add event tracking only for real decisions (outbound
  shop/CV clicks).
- Keep `README.md` current: stack, routes, commands, deploy, env vars.
- Record consequential decisions in `discussions/` (append-only) and
  architecture constraints in this file.
- Every deploy should be reproducible from a clean clone plus documented
  secrets.

## 4. Security baseline

Threat model for this project: a static site, a Decap CMS admin with GitHub
OAuth, a small OAuth proxy, GitHub Actions with deploy credentials, SSH to the
server, and third-party admin scripts. The site has no user accounts or
database, which keeps the surface small but not empty.

### Response headers (set at nginx; `next.config.headers` is unsupported under export)

- `Strict-Transport-Security: max-age=63072000; includeSubDomains` (preload
  only after you are sure).
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: geolocation=(), camera=(), microphone=()` (trim to what
  you actually use).
- `Content-Security-Policy` with at least `frame-ancestors 'none'` or
  `'self'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`.
  Prefer a strict hash-based policy for the static site. The `/admin/` surface
  needs its own allowances for unpkg and Decap; do not weaken the whole site
  for the admin.
- `Cross-Origin-Opener-Policy: same-origin` and
  `Cross-Origin-Resource-Policy: same-site` where they don't break the CMS
  popup; test the OAuth flow before enabling COOP.
- Do not send `X-Powered-By` or a versioned `Server` header.
- `X-XSS-Protection: 0` (the old filter causes more problems than it solves).

CSP for a static export cannot use per-request nonces (nonces require dynamic
rendering). Use hashes or a static policy delivered by nginx; `frame-ancestors`
and reporting are header-only, not meta-tag.

### Input/output and XSS

- Encode by context. `JSON.stringify` is not safe inside `<script>`:
  `</script>` terminates the block. Escape `<` as `\u003c` (and `>`/`&` where
  practical) or use a serializer built for the context.
- Never build HTML by string concatenation with untrusted data.
  `dangerouslySetInnerHTML` only for trusted, sanitized CMS HTML.
- If rich text must be rendered, sanitize with DOMPurify on a strict allowlist.
- Don't rely on client-side checks for anything security-relevant.
- No `eval`, `new Function`, or string `setTimeout`.

### OAuth / CMS admin

- Validate the OAuth `state` on the callback; generate it per attempt and tie
  it to the popup session. Current project code generates but never checks it.
- Use the exact redirect URI registered with GitHub; never reflect a
  caller-supplied one.
- Never put the access token in a URL, log, or page that other origins can
  read. `postMessage` with an exact target origin.
- Least-privilege GitHub account; review the scopes (`repo` is broad).
- Keep `/admin/` out of search: `noindex` plus, if possible, a `X-Robots-Tag`.
- Treat uploaded media as executable content: restrict types, serve
  `Content-Disposition: attachment` for untrusted files, and be careful with
  SVG (it can carry script).
- Prefer SRI for CDN scripts (unpkg React/Decap currently have none), or
  vendor them.

### GitHub Actions

- `permissions: {}` at workflow level; grant only what a job needs.
- Pin actions to a full commit SHA (or use workflow lockfiles); `@v4` tags are
  mutable.
- `actions/checkout` with `persist-credentials: false` unless the job pushes.
- Never `pull_request_target` + checkout of untrusted code. Avoid
  `workflow_run` chains; use `workflow_call`.
- No secrets in jobs triggered by external PRs. Require approval for
  production deploys via environments.
- Keep the deploy job on `main` only; add a separate unprivileged PR job for
  build/typecheck/tests.
- Dependabot/Renovate for actions and npm, with a cooling-off period.
- Consider `zizmor` and CodeQL `language: actions`.

### Deploy and secrets

- Do not `ssh-keyscan` blindly at deploy time. Pin the host key as a secret or
  use a verified known_hosts.
- Restrict the deploy key on the server (`command=`, `no-pty`, `no-forwarding`)
  and keep the deploy script in version control.
- Document rollback (previous `out/` artifact or server release directory).
- `.env*` is ignored; `NEXT_PUBLIC_*` is public. Rotate anything that leaks.
- Run `npm audit`/Dependabot; remove unused dependencies (three.js is currently
  unused by the app and still installed).

### Privacy and payments

- Collect the minimum. Don't ship a phone number or unused profile fields to
  the client.
- Analytics without cookies still counts as analytics; disclose it and keep
  the footer honest.
- For the shop, the payment provider handles card data. If a webhook ever
  exists, verify its signature and make fulfillment idempotent.
- Keep a short privacy note reachable from the footer if you keep analytics.

## 5. Next.js 16 do's and don'ts (this project)

The version has breaking changes. Read `node_modules/next/dist/docs/` before
trusting memory. Verified against the bundled 16.3.4 docs.

Do:

- Default to Server Components; add `"use client"` only for state, effects,
  event handlers, or browser APIs.
- Export `metadata`/`generateMetadata` only from server components. Set
  `metadataBase`, title template, per-page description, canonical, and OG.
- Use `next/font` (self-hosted at build) and the `public/` folder for assets.
- Use `export const dynamic = "force-static"` for route handlers, `robots`,
  and `sitemap` under static export.
- Keep `trailingSlash: true` and write URLs with trailing slashes.
- Test `npm run build`, not just `npm run dev`; export errors appear at build.
- Prefer server-rendered content over client-mounting it.

Don't (unsupported under `output: "export"`):

- `headers()`, `redirects()`, `rewrites()`, `proxy`/middleware, ISR,
  Draft Mode, Server Actions, cookies, intercepting routes, dynamic routes
  with `dynamicParams: true` or without `generateStaticParams`, Request-based
  route handlers, the default `next/image` loader.
- `next start` as a production server for an export (the `start` script is
  misleading here).
- Import server-only data into a client component "because it's just JSON".
- Assume a nonce-based CSP is possible on statically rendered pages.
- Assume `headers` in `next.config` will apply. They won't; use nginx.

Project-specific Next notes:

- `/work` is a meta-refresh stub with a canonical to `/developer/` and
  `noindex`; don't add it to the sitemap.
- `sitemap.ts` should use a content-derived date, not `new Date()` at build.
- The preview token is public by design (`public/admin/preview.js` must match
  `NEXT_PUBLIC_PREVIEW_TOKEN`). It is not a secret and must not be treated as
  authorization.
- `lib/content.ts` is imported by client components, so all content JSON can
  end up in the shared client chunk. Pass only what a page needs, or split the
  module, before adding personal data.
- Client Components are still prerendered to HTML at build; they don't have to
  hide content from crawlers. But they do hydrate the whole subtree.

## 6. Tailwind v4 and CSS in this repo

- Tailwind v4 is CSS-first: tokens live in `@theme` in `app/globals.css`; there
  is no `tailwind.config`.
- Never define a token as `var(--same-token)`. The current font tokens are
  self-referential and only work because the unlayered `next/font` class wins;
  that is fragile.
- Keep hand-written component classes in `@layer components`.
- Prefer utilities for layout and component classes for repeated motifs
  (`dirrow`, `cmd`, `kicker`, `man`, `colophon`).
- The global reduced-motion block kills all animation/transition; state
  changes must still be understandable without motion.
- `animation-timeline: view()` needs an `@supports not (...)` fallback.
- Check `@property` support; the dot field degrades without it but must not
  break layout.
- Theme variants override the semantic tokens on `html[data-theme="light"]`;
  components keep their structure. Default stays dark, the choice persists in
  `localStorage("cf-theme")`, and a pre-paint inline script applies it. Check
  contrast in both themes (light `fg-3` had to be darkened to pass).
- Legacy token names (`--color-brass`, `--color-copper`, …) are remapped
  deliberately; don't rename them without migrating all CMS HTML strings.

## 7. Decap CMS and content workflow

- Save = git commit to `content`. Publish = promote to `main`.
- Keep `content` in sync with `main`; if `content` is behind, a CMS save based
  on stale files can revert newer work on merge. Rebase/merge `main` into
  `content` before the next editing session.
- Never edit the same file on both branches at once. Promote with a clean
  working tree; resolve conflicts deliberately.
- `promote-content.sh` should refuse a dirty tree and should not leave the repo
  mid-merge without saying so loudly.
- Every CMS field must render somewhere. Current dead fields: `shared.tagline`,
  `shared.footerLinks`, `workPage.index/eyebrow/title/lede/resumeLabel`,
  `templates.items[].image/imageAlt`, `skills.also`, `profile.phone`,
  `siteMeta.title`, `home.index[].n`. Wire or delete them.
- HTML fields (`currentlyHtml`, `furtherHtml`, `contactHtml`, `ctaHtml`, …)
  are trusted-editor input. Sanitize if that trust changes.
- Media lives in `public/uploads`; review uploaded file types and sizes.
- Live preview is client-only: postMessage (same origin) → localStorage →
  deep merge. Keep the origin check; don't accept drafts from other origins.
- The preview token is a UX gate, not a security control.
- Validate the JSON shape at build time so a CMS save can't crash the site.

## 8. Project invariants

- The design direction is "workshop ledger" (set 2026-12-23): quiet dark
  surface, hairline structure, one lime accent, mono for meta, sans for
  reading, square corners, no heavy shadows or glows. It refines the 2026-10
  neo-brutalist-terminal lock rather than replacing the terminal voice. New
  pages extend it; they don't restyle it. When unsure: this file first, then
  `discussions/2026-10-23-redesign-intent.md` (historical context).
- No UI component library, no WebGL in the main UI, no full-screen 3D hero.
  The 3D shop is a separate prototype branch; it does not ship through `out/`.
- The Gumroad storefront source lives in `gumroad/` and does not ship through
  `out/` either. `profile.html` is dependency-free; product pages are the
  source of truth; never embed buy buttons in the profile HTML.
- All copy comes from `content/`. If you add a string, add the CMS field too.
- Nav has four slots: Software, Studio, Crochet, Templates. `/work` is folded
  into `/developer/`.
- Motion is hand-written CSS with reduced-motion kill paths and zero idle rAF.
- Claims must be true and sourced from content. "Eight products" belongs to
  Fynd, not four companies; fix the home blurb.
- Discussions are append-only. Never edit prior minutes.
- Don't commit `.env*` (except `.env.example`), `out/`, `.next/`,
  `discussions/`, or `.opencode/`.

The 2026-12-23 direction, in five lines (unslop format):

- **Product.** A personal site and small shop for Calvin Dsouza: software,
  3D and crochet work, plus patterns and templates.
- **Character.** Exact, tactile, dryly warm.
- **World.** A workshop ledger: paper notes, terminal readouts, yarn, tools
  on a bench.
- **Moments.** The name as the hero typographic moment; the four-practice
  ledger; the real template preview on the templates page.
- **Signature.** The shell-prompt wordmark (`$ calvin.makes.fyi`) and small
  mono ledger numbers.

Design rules that follow from it:

- Headings are sentence case at weight 500–600, never 800–900 uppercase.
- One accent (lime). Warm amber and danger red are semantic only, never
  chrome.
- Labels are lowercase or sentence case mono, not wide-tracked uppercase.
- Hairlines and surface steps create depth; no offset shadows, no glows.
- One primary action per screen; secondary and quiet actions follow.
- The dot field stays a texture (very low alpha), not a feature.
- No fake live indicators, no loader theater, no invented numbers.
- Routes share the shell but may carry one accent and one layout
  signature each (set `data-zone` on `<main>`): Software = lime working
  document with a section index, Studio = amber contact sheet with a split
  portfolio, Crochet = rose stitched paper, Templates = periwinkle shelf.
  Keep it to one accent per screen and check both themes.

## 9. Repository research verdicts

Reviewed 2026-12-23. "Adopt" means used in this project; "reference" means
bookmark only; "skip" means it conflicts with this project's direction.

| Repository / site | Verdict | Why |
| --- | --- | --- |
| [heydamir/unslop](https://github.com/heydamir/unslop) | Adopt locally | Design-audit skill with a strong craft checklist; kept as a local skill, use as an audit, not a restyle. CC BY 4.0. |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) | Adopt locally | `emil-design-eng` is directly applicable to this project's motion and interaction work. MIT. |
| [magicuidesign/magicui](https://github.com/magicuidesign/magicui) | Skip | Component library; the locked direction is hand-written CSS with no UI library. |
| [Aceternity UI](https://ui.aceternity.com/) | Skip | Same reason; also heavily motion/gradient-driven, opposite of this aesthetic. |
| [component-library topic](https://github.com/topics/component-library) | Reference | Discovery index only. |
| [awesome-ui-components](https://github.com/awesomelistsio/awesome-ui-components) | Reference | Index of primitives; useful if a specific accessible primitive is ever needed. |
| [18 UI libraries article](https://www.sagarithm.me/b/the-18-best-ui-component-libraries-ready-to-use) | Reference | Landscape overview; no project action. |
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Skip | Large generic design-system generator; it would fight the locked direction. |
| [dickwu/apple-design-skill](https://github.com/dickwu/apple-design-skill) | Skip | Apple HIG for app platforms; this is a web terminal portfolio. |
| [Jakubantalik/transitions.dev](https://github.com/Jakubantalik/transitions.dev) | Reference | Good CSS transition recipes; copy a single snippet if a specific interaction needs it, don't install the whole skill. |
| [OWASP/CheatSheetSeries](https://github.com/OWASP/CheatSheetSeries) | Mandatory reference | Security baseline for this project; see §4. |
| [alexpate/awesome-design-systems](https://github.com/alexpate/awesome-design-systems) | Reference | Design-system directory; no code needed. |
| [recent.design](https://recent.design/) | Reference | Visual inspiration only. |
| [godly.design](https://godly.design/) | Reference | Visual inspiration only. |
| [Awwwards](https://www.awwwards.com/) | Reference | Visual inspiration only. |
| [CSS Design Awards](https://www.cssdesignawards.com/) | Reference | Visual inspiration only. |
| [hoverstat.es](https://www.hoverstat.es/) | Reference | Interaction inspiration, with good notes on what makes each site work. |
| [refero.design](https://refero.design/) | Reference | Product-flow inspiration (site is client-rendered; bookmark). |
| [pageflows.com](https://pageflows.com/) | Reference | Real user-flow recordings for checkout/onboarding patterns. |

Project-local skills added under `.opencode/skills/` (gitignored, this machine
only): `emil-design-eng` and `unslop`, with their upstream licenses and text
references. They are not global installs and can be deleted without affecting
the build.

## 10. Pre-ship checklist

Content

- [ ] Every visible string comes from `content/` (or is intentionally UI chrome).
- [ ] No dead CMS field added; removed fields removed from `config.yml` too.
- [ ] Dates, roles, links, and claims are current and true.
- [ ] CV and resume path work; contact links work.

Accessibility

- [ ] Keyboard-only pass: skip link, nav, every control, focus visible, no trap.
- [ ] One `h1`, sensible heading order, landmarks, `aria-current`.
- [ ] Contrast checked on rendered pixels in both themes; focus ring
      contrast checked.
- [ ] `prefers-reduced-motion` leaves a usable page; no infinite motion.
- [ ] Images have correct alt; decorative ones are empty/aria-hidden.

Performance

- [ ] Build and measure: LCP/INP/CLS, JS gz per route, CSS gz.
- [ ] No new heavy dependency; fonts limited; images sized.
- [ ] No idle rAF, interval, or listener without cleanup.

SEO / sharing

- [ ] Per-page title, description, canonical.
- [ ] OG/Twitter image and JSON-LD (`Person`, `ProfilePage`) for new pages.
- [ ] Sitemap deterministic and includes every indexable route.
- [ ] `/work`-style stubs are `noindex` and canonical to the target.

Security

- [ ] No secret in client code, content, or repo.
- [ ] Any new HTML sink is context-encoded or sanitized.
- [ ] OAuth state validated; exact redirect URI; exact postMessage origin.
- [ ] Workflow permissions minimal; actions pinned; no untrusted PR secrets.
- [ ] Security headers still present at nginx (test with curl `-I`).
- [ ] Dependencies audited; unused ones removed.

Deploy

- [ ] `npm run build` from a clean clone.
- [ ] `content` branch synced; promotion clean.
- [ ] Rollback path known.
- [ ] Post-deploy smoke: home, each route, 404, CV, admin login.

## 11. Backlog after the 2026-12-23 pass

Completed in the workshop-ledger pass:

- [x] Escaped script-context JSON and validated OAuth `state` in
      `scripts/decap-oauth-proxy.js`; added CSP/frame/referrer headers.
- [x] Added OG/Twitter metadata and images (`app/opengraph-image.png`,
      `app/twitter-image.png`), Person JSON-LD, and a web manifest.
- [x] Made sitemap `lastModified` content-derived.
- [x] Added pull-request CI (build/typecheck) and Dependabot; hardened the
      deploy workflow permissions and pinned its actions.
- [x] Unignored `.env.example` and refreshed `README.md`.
- [x] Rendered `public/templates/spooky-invite.png` on `/templates/`.
- [x] Removed the loader overlay and rebuilt the nav, hero, ledger rows,
      page headers, spec lists, command buttons and footer.
- [x] Added route-specific accents and layout signatures (developer index
      and working-document header, studio split, craft stitch rules,
      templates shelf) plus the optional light theme.

Still open:

Priority 1 (correctness/process)

- [ ] Re-sync `content` with `main` before the next CMS publish.
- [ ] Add ESLint and a Playwright + axe smoke test.
- [ ] Decide every dead CMS field: wire or delete.
- [ ] Update `site-meta.updatedAt`; fix the home "eight products" claim and
      the `"fiber"` tagline.

Priority 2 (quality)

- [ ] Split content per page or pass props from server components; stop
      shipping `profile.phone` and the whole corpus to every client.
- [ ] Remove unused `three`, `@react-three/*`, `@types/three`, and
      `transpilePackages: ["three"]` until a real demo exists.
- [ ] Extract the duplicated `asText`/`asSpecList`/`renderHtml` helpers.
- [ ] Fix the self-referential font tokens; clean up the reduced-motion
      listener, field-toggle hydration flash, and silent clipboard failure.
- [ ] Add `permissions` and host-key verification to the deploy details
      documented in §4; move the server deploy script into the repo.

Priority 3 (prototype)

- [ ] Publish the Gumroad profile page once the `gumroad` CLI is installed and
      authenticated (`gumroad user page publish ./gumroad/profile.html`).
- [ ] Implement the draw-call merge in `prototype/shop/index.html`
      (`mergeGeometries` is imported but unused).
- [ ] Add WebGL context-loss handling and a no-JS fallback.
- [ ] Observe `prefers-reduced-motion` changes after load; fix the `nudging`
      render-loop gate.
- [ ] Split the 1,345-line prototype before productionizing.

## 12. Sources

- Next.js 16.3.4 bundled docs: `node_modules/next/dist/docs/` (static exports,
  metadata/OG, fonts, images, server/client components, CSP, production
  checklist).
- [OWASP CheatSheetSeries](https://github.com/OWASP/CheatSheetSeries), in
  particular: Web Frontend Security, Next.js Security, HTTP Headers, Content
  Security Policy, GitHub Actions Security, Third-Party Payment Gateway
  Integration, User Privacy Protection.
- [web.dev Core Web Vitals](https://web.dev/articles/vitals).
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) and the
  [WAI Authoring Practices](https://www.w3.org/WAI/ARIA/apg/).
- MDN for HTML/CSS/JS primitives and `prefers-reduced-motion`,
  `prefers-contrast`, `forced-colors`.
- Repository research listed in §9.
