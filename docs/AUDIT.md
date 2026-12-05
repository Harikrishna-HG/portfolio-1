# Portfolio audit — harikrishnagautam.com.np

**Date:** 5 December 2026
**Scope:** every source file in this repository (`app/`, `components/`, `lib/`,
`public/`, config), reviewed against the working tree on top of commit `d35423f`.
**Method:** line-by-line code review, `eslint` (clean), `tsc --noEmit` (clean),
`npm audit` (7 advisories against `next@16.4.2`). After the fixes: Lighthouse
12 runs on local production builds (Edge, headless), Puppeteer checks for
overflow and animation state at 320–1920 px, and screenshots.

> **Results:** the measured before/after Lighthouse scores are in
> [§13](#13-what-was-done-and-measured-results). The 1–10 scorecard below is a
> reviewer rubric, not a Lighthouse score.

Status labels used throughout:

| Label | Meaning |
| --- | --- |
| **Done** | Implemented and verified (see §13) |
| **Your call** | Needs a content, brand, or privacy decision only you can make. Not changed. |
| **In progress** | Handled by the separate photo/certifications work, which has now landed |

---

## 0. Summary

The site has an unusually solid foundation for a personal portfolio: it is
statically prerendered, fully typed, data-driven (one content file), bilingual,
honest about what it claims, and already has a skip link, a focus-trapped modal,
reduced-motion support, an Open Graph image, a sitemap and JSON-LD.

What holds it back is **positioning, not engineering**. A recruiter opening it on
a phone sees a name and a 12 px line of technology names. They don't see a job
title, a location, a call to action, or any evidence (links, screenshots,
numbers) behind the projects. Work experience is the sixth item in the
navigation, below "Research interests" (a section that says it is *not*
expertise). The page also fails WCAG contrast on its muted text. It ships with
no HTTP security headers, and it runs on a Next.js version with published
advisories.

### Scorecard (reviewer rubric, not Lighthouse)

| Area | Before | Main reason | After fixes | Lighthouse (after) |
| --- | :-: | --- | :-: | :-: |
| Visual design | 6 | Clean system; weak hierarchy (9 px section headings), unfinished-looking placeholders, mixed chip styles | 7 | — |
| UX | 5 | Role and CTA missing above the fold; experience buried | 8 | — |
| Accessibility (WCAG 2.2 AA) | 6 | Contrast failures in both themes; label-in-name; focus obscured on mobile | 9 | **100** (was 96) |
| Performance | 7 | Everything hydrates; whole content file + GSAP in the client bundle | 8 | **92** mobile / **100** desktop |
| SEO | 7 | Technically complete, but metadata describes a React/Next.js developer | 9 | **100** |
| Security | 5 | Tiny attack surface, but no headers, vulnerable framework, `innerHTML` pattern | 9 | Best practices **100** |
| Responsive | 7 | Works everywhere; tablet single-column, iOS `100vh`, ultra-wide imbalance | 9 | No overflow 320–1920 px |
| Content | 6 | Real and specific; no numbers, links, or case studies | 6 *(needs you)* | — |
| Conversion | 4 | No CTA until the last section; no proof, no availability signal | 7 | — |
| Code quality | 7 | Typed and data-driven; duplication, 1,250-line content file, stale README | 8 | — |

The remaining gap to 9–10 in design, content, and conversion depends on the
decisions in [§12](#12-decisions-needed-from-you): evidence, availability, brand
colour, and chip style.

### Top 10 issues, in priority order

1. **Hero never states your role on mobile, and there is no call to action above the fold.**
   The job title lives only in the sidebar, which is hidden below 768 px. The CV
   button is in the last section. → **Done**
2. **Work experience is buried.** It sits under "Experience & Activities", the
   6th of 9 nav items, mixed with conference volunteering. → **Done**
3. **Muted text fails WCAG 1.4.3 contrast**: 3.5 : 1 in light mode and 3.0 : 1 in
   dark mode (4.5 : 1 required). Section headings are 9 px. → **Done**
4. **`next@16.4.2` has 7 published advisories.** 16.5.0 fixes them. → **Done**
5. **No HTTP security headers**: no CSP, framing protection, `nosniff`,
   Referrer-Policy, Permissions-Policy, or HSTS. → **Done**
6. **Projects have no evidence**: no live link, screenshot, metric, or
   case-study field is filled in. Cards show empty grey boxes. → **Done** (boxes) / **Your call** (evidence)
7. **SEO metadata targets the wrong stack.** Title, description, and keywords say
   React, Next.js, and AWS. The content says C#, ASP.NET Core, Laravel, and SQL
   Server. → **Done**
8. **`dangerouslySetInnerHTML`** renders project paragraphs, and JSON-LD isn't
   `<`-escaped. → **Done**
9. **Mobile layout bugs**: the modal uses `100vh`, so iOS cuts off the bottom.
   Top-bar offsets are hard-coded magic numbers (59 px / 67 px). Focused elements
   can hide under the fixed bar. → **Done**
10. **Duplication**: the same GSAP reveal boilerplate appears in 9 components,
    there are two near-identical contact builders, and section order is defined
    in two places. → **Done**

---

## 1. Design and visual audit

**First impression (5-second test).** On desktop the impression is calm,
typographic, and CV-like. That fits a backend-leaning engineer and is a good
base. On mobile the first screen is a 72 px square photo, your name, and a
12 px grey line of technologies. Nothing says *what you do* or *what to click*.
It doesn't look outdated. It looks unfinished in places, mainly the empty
project boxes.

| # | Issue | Why it matters | Fix | Status |
| - | --- | --- | --- | --- |
| D1 | Section headings (`.section-label`, real `<h2>`s) are **9 px**, uppercase, muted grey | The page's structural headings are its least visible text, which inverts the visual hierarchy. They're also hard to read. | Raise to 11–12 px and keep the uppercase label style | Done |
| D2 | Hero hierarchy: name 28 px, then subtitle 12 px muted, then contact links 11 px muted | Everything after the name reads as fine print | Add a 15–16 px role line ("Software Developer · Kathmandu, Nepal") and turn contacts into a CTA row | Done |
| D3 | Project cards without a `thumb` show a large grey 16:9 box that repeats the project name | All three visible projects have no image, so the grid looks like a wireframe | Render no media area when there's no image. Add real screenshots when you can. | Done / Your call |
| D4 | Skills mix **22 coloured chips with 18 plain outlined tags** in the same rows (C# is purple, PHP is a grey outline) | Reads as random. In a monochrome design the rainbow chips are the main clutter. | Pick one: all monochrome tags (recommended) or colour every chip. 27 of the 49 `skillColors` entries are unused anyway. | Done in design Phase 1: skills are plain text lists and the colour map is gone |
| D5 | Brand colour is in flux. The CSS was changed back to monochrome, but `theme-color`, the manifest, and the OG card still use purple `#8000ff`. | On Android the browser chrome turns purple over a black-and-white site, and the share card doesn't match the page. | Pick one accent and use it in `globals.css`, `layout.tsx` (`themeColor`), `manifest.ts`, and `lib/og.tsx` | Your call |
| D6 | Every paragraph, list item, and heading changes colour on hover (`p:hover, li:hover …`) | Colour change on hover signals "clickable". Plain text that reacts misleads users. | Remove the rule and keep hover feedback for interactive elements only | Done in design Phase 1 |
| D7 | Body copy was reduced to 14 px (bio), 12 px (subtitle), and 11 px (contact links) in the working tree | Below comfortable reading size for long text, especially for Devanagari script | 16 px for running text, 13–14 px minimum for metadata | Done in design Phase 1: running text 16 px, nothing below 12 px |
| D8 | Nepali text has no Devanagari webfont, so it falls back to whatever the OS has (Nirmala UI, Kohinoor…) | Inconsistent rendering across devices in Nepali mode | Add `Noto_Sans_Devanagari` via `next/font/google` with `preload: false` | Recommendation |

---

## 2. UX audit

**Can a recruiter tell who you are in 10 seconds?** On desktop, mostly: the
sidebar shows "Software Developer". On mobile, no.

**Current order:** Home → Projects → Research interests → (Notes, hidden while
empty) → Skills → Education → Experience & Activities → Certifications →
Languages → Contact.

**Recommended order** (what a reviewer scans for, in order):

```
Home (who, what, where, CTA)
→ Experience          ← jobs only
→ Projects            ← evidence
→ Skills
→ Education
→ Awards & Certifications   ← lead with the UGC grant
→ Activities          ← conferences, workshops, community
→ Research interests
→ Notes (when it has content)
→ Languages
→ Contact
```

| # | Issue | Why it matters | Fix | Status |
| - | --- | --- | --- | --- |
| U1 | No job title in the hero, and the sidebar title is `display: none` at ≤ 768 px | Mobile visitors never see your role | Role and location line in the hero | Done |
| U2 | The only CV link is in the last section | The most important conversion action requires scrolling the whole page | "Download CV" and "Email me" buttons in the hero | Done |
| U3 | Jobs (Global Space, CodSoft) are mixed with conference IT support and a workshop | Dilutes real experience and makes tenure harder to scan | Split into **Experience** and **Activities**, both rendered by one timeline component | Done |
| U4 | "Research interests" is the 2nd section after Projects, and its own note says *not expertise* | Leads with self-declared non-expertise | Move it below the credentials | Done |
| U5 | "Certifications" holds a **UGC startup grant**, ambassador roles, and workshop attendance, sorted arbitrarily (2026, 2025 ×4, 2026) | Your strongest award is mislabelled and easy to miss | Rename to "Awards & Certifications" and sort newest first | Done |
| U6 | Skills has a category called "Languages" (programming), and there's a separate Languages section (spoken) | Naming collision | "Programming Languages" | Done |
| U7 | Phone number shows a **globe** icon | Small, but looks careless | Add a phone icon | Done |
| U8 | Mobile menu: Escape closes it but leaves focus nowhere | Keyboard users lose their place | Return focus to the menu button | Done |
| U9 | The "Download CV" button opens the PDF in a new tab instead of downloading | The label promises something else | Add `download="Harikrishna-Gautam-CV.pdf"` | Done |

---

## 3. Accessibility audit (WCAG 2.2 AA)

**Estimated score: 6/10** (reviewer rubric). Automated Lighthouse checks would
mostly flag contrast. The other failures below need manual testing to catch.

**Strengths already in place:** skip link with a focusable `<main>`, semantic
landmarks, a single `<h1>`, a focus-trapped modal with focus restore and Escape,
`aria-pressed` filter chips, `aria-expanded` and `aria-controls` on the menu,
`:focus-visible` outlines, `prefers-reduced-motion` honoured in CSS and JS, and
`<html lang>` following the selected language.

| # | WCAG SC | Violation | Fix | Status |
| - | --- | --- | --- | --- |
| A1 | **1.4.3 Contrast (Minimum)** | `--text-muted` `#888` on white = **3.54 : 1**; dark `#666668` on `#1c1c1e` = **2.97 : 1**. Used for dates, tags, section headings, notes, and hero links. | Light `#6b6b6b` (5.3 : 1 on white, 4.85 : 1 on `--bg-secondary`); dark `#8e8e93` (5.2 : 1, 4.8 : 1 on `--bg-secondary`) | Done |
| A2 | **2.5.3 Label in Name** | Theme button has `aria-label="Toggle dark mode"`, but in dark mode its visible text is "Light mode". Voice-control users saying "click Light mode" fail. | Remove the `aria-label`; the visible text is already a good name | Done |
| A3 | **2.4.11 Focus Not Obscured (Minimum)** *(new in 2.2)* | On mobile, the fixed top bar (~56 px) covers elements that receive focus near the top of the viewport. `scroll-margin-top` only covers sections. | `html { scroll-padding-top: var(--topbar-height) }` at ≤ 768 px | Done |
| A4 | **2.1.1 Keyboard** | Activity photos were `<img onClick>`, which keyboard users can't reach | Photos as `<button>`s (the new `PhotoStrip` does this) | In progress |
| A5 | 1.3.1 Info and Relationships *(best practice)* | Item titles in Education, Experience, and Certifications are `<div>`s, so screen-reader users can't jump between entries | Make them `<h3>` | Done |
| A6 | 2.5.8 Target Size (Minimum) *(borderline)* | Hero contact links are ~19 px tall (11 px text). They likely pass through the spacing exception, but are hard to tap. | Becomes moot with the hero CTA buttons. Give small controls a `min-height: 24px`. | Done |
| A7 | 4.1.2 Name, Role, Value *(best practice)* | Lightboxes use `role="presentation"` with no dialog semantics | `role="dialog" aria-modal="true" aria-label=…` | Done |
| A8 | Robustness | `html.lang-pending { visibility: hidden }` hides the **entire page** for Nepali-mode visitors until React hydrates. If JS fails or is slow, the page stays blank. | Add a CSS failsafe that reveals the page after 1.5 s regardless | Done |

Fixed contrast tokens:

```css
:root { --text-muted: #6b6b6b; } /* was #888888 — 3.54:1 → 5.33:1 */
.dark { --text-muted: #8e8e93; } /* was #666668 — 2.97:1 → 5.2:1 */
```

Failsafe for the language flash guard:

```css
html.lang-pending {
  visibility: hidden;
  animation: lang-reveal 0s linear 1.5s forwards; /* never stay hidden */
}
@keyframes lang-reveal { to { visibility: visible; } }
```

---

## 4. Performance audit

Measured results are in [§13](#13-what-was-done-and-measured-results). The
findings below come from the code review.

**Already good:** the page is fully static (`○` prerendered), the font is
self-hosted via `next/font` with `display: swap`, the hero photo goes through
`next/image` (the 348 KB JPEG is served as a small resized WebP) and is preloaded, there are no
third-party scripts, and project thumbnails use `next/image` with `sizes`.

| # | Bottleneck | Impact | Fix | Status |
| - | --- | --- | --- | --- |
| P1 | **Every section is a client component**, so `lib/data.ts` (≈1,250 lines: both languages, 49 chip colours, 3 hidden projects) ships to the browser and hydrates | High (TTI/TBT on mid-range phones) | Long term: render both languages on the server and switch with CSS (`html[lang="ne"] [data-lang="en"] { display: none }`). Every section can then be a server component, and only the toggles, modal, and animations stay client-side. | Recommendation |
| P2 | **Hydration flicker.** Server HTML paints visible, then `gsap.from({autoAlpha: 0})` hides it after hydration and fades it back in. This includes the hero bio (a likely LCP candidate). | Medium (perceived jank; can delay LCP) | Don't animate above-the-fold text. Keep motion for below-the-fold reveals. | Recommendation |
| P3 | Scroll handler in `Sidebar` runs `getBoundingClientRect()` on every section for **every scroll event**, unthrottled | Medium (scroll jank on low-end devices) | Throttle to one run per animation frame (or use `IntersectionObserver`) | Done |
| P4 | GSAP core plus ScrollTrigger, ScrollToPlugin, and SplitText load on first paint | Low–medium | Acceptable. SplitText is used only for the hero name, so a CSS animation could replace it. | Recommendation |
| P5 | `images.formats` defaults to WebP only | Low | Add AVIF: `formats: ["image/avif", "image/webp"]` | Done |
| P6 | `priority` on `next/image` is deprecated in Next 16 | None (future-proofing) | `loading="eager"` + `fetchPriority="high"`, as the Next 16 docs recommend for above-the-fold images. (Swapping in `preload` alone dropped the photo's request to *Low* priority, which testing caught.) | Done |
| P7 | Three Lato weights (400/700/900); 900 is used only for the name and modal title | Low (~20 KB) | Optional: drop 900 | Done in design Phase 1: the name uses 700 |
| P8 | Unreferenced assets (checked after the photo work landed): `public/profile.svg`, `public/projects/yatayat.png` (339 KB), `public/activities/photo-*.{png,svg}` (1.3 MB). `IT-Support.jpg` and `certification-learn-and-earn.jpg` in the repo root (~2 MB each, untracked) are uncompressed originals of photos now in `public/`. | None at runtime; bloats the repo and deploys | Delete the unused files; don't commit the root originals | Your call |
| P9 | `android-chrome-512x512.png` is 555 KB | Low (fetched only on install) | Re-export with compression (< 60 KB) | Recommendation |

Two more fixes came out of measurement (details in §13). Thumbnails now go
through `next/image`, which cut page weight by 77%. Scroll-animation setup now
runs after hydration, which halved the longest main-thread task. The biggest
remaining lever is P1. It needs your go-ahead, because it changes how bilingual
content is rendered.

---

## 5. SEO audit

**Already in place:** `metadataBase`, canonical URL, `robots` meta, Open Graph
and Twitter cards with a generated 1200×630 image (with `alt`), `sitemap.xml`,
`robots.txt`, a web manifest, `Person` + `WebSite` JSON-LD linked by `@id`, one
`<h1>`, and section `<h2>`s.

| # | Issue | Fix | Status |
| - | --- | --- | --- |
| S1 | `siteTitle`, `siteDescription`, and keywords say "React, Next.js, .NET, SQL Server and AWS". Every project and job on the page is C#/ASP.NET Core and PHP/Laravel. | Align them with the real content (below) | Done |
| S2 | JSON-LD hard-codes `jobTitle`, `knowsLanguage`, and `alumniOf`, which will drift from `lib/data.ts` | Derive them from `profile`, `languages`, and `education` | Done |
| S3 | No `ProfilePage` node, which is the schema.org type Google documents for profile pages | Wrap `Person` as `mainEntity` of a `ProfilePage` | Done |
| S4 | JSON-LD `description` is the subtitle, a bare list of technologies | Use a sentence (the meta description) | Done |
| S5 | Manifest description says "full stack developer and software engineer" | Reuse `siteDescription` | Done |
| S6 | Item titles are `<div>`s (see A5) | `<h3>` gives crawlers an outline too | Done |
| S7 | `robots.host` is a non-standard (Yandex-only) directive | Harmless; can stay | — |
| S8 | There's one URL, so projects can't rank on their own | Long term: `/projects/[id]` pages, each with its own metadata | Recommendation |

Proposed metadata (title ≤ 60 chars, description ≤ 160 chars):

```ts
export const siteTitle =
  "Harikrishna Gautam — Software Developer in Kathmandu, Nepal";
export const siteDescription =
  "Software developer in Kathmandu, Nepal building production web systems with C#, ASP.NET Core, Laravel, SQL Server and MySQL.";
```

Proposed JSON-LD shape:

```json
{
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "ProfilePage", "@id": "…/#profile", "url": "…", "mainEntity": { "@id": "…/#person" } },
    { "@type": "Person", "@id": "…/#person", "name": "…", "jobTitle": "<profile.title.en>",
      "address": { "@type": "PostalAddress", "addressLocality": "Kathmandu", "addressCountry": "NP" },
      "knowsLanguage": ["<from languages>"], "alumniOf": [{ "@type": "CollegeOrUniversity", "name": "<from education>" }] },
    { "@type": "WebSite", "@id": "…/#website", "publisher": { "@id": "…/#person" } }
  ]
}
```

---

## 6. Security audit

**Attack surface is small:** the site is static, with no forms, no API routes,
no cookies, no third-party scripts, and no remote image domains. All
`target="_blank"` links already use `rel="noopener noreferrer"`.

| # | Risk | Severity | OWASP 2021 | Fix | Status |
| - | --- | --- | --- | --- | --- |
| X1 | `next@16.4.2`: 7 advisories (cache poisoning/disclosure in `use cache`, Edge cookie exposure, self-hosted response injection, **SVG rejection bypass in the image optimizer**). Most target features this site doesn't use. The image optimizer *is* used, but only for local files. | Moderate | A06 Vulnerable Components | Upgrade `next` and `eslint-config-next` to 16.5.0 | Done |
| X2 | No security headers at all | Medium | A05 Misconfiguration | Add headers in `next.config.ts` (below) | Done |
| X3 | `ProjectModal` renders `p` blocks with `dangerouslySetInnerHTML`. The content is author-controlled today, but any future CMS or contributor input becomes stored XSS. | Low | A03 Injection | Replace with a safe inline renderer (`**bold**`, `[label](https://…)`), escaped by React | Done |
| X4 | JSON-LD is serialised without escaping `<`. A `</script>` in any data field would break out of the tag. | Low | A03 Injection | `JSON.stringify(graph).replace(/</g, "\\u003c")` | Done |
| X5 | Phone number and ward-level street address ("Koteshwor-32") sit in `lib/data.ts`, which ships in the client bundle **even though the address is never displayed** | Low (privacy, spam, scraping) | — | Show the city only; decide whether the phone number belongs on a public site | City-only: Done. Phone: removed from the hero in design Phase 1, still shown in Contact. Your call whether to keep it. |
| X6 | Inline theme script and JSON-LD need `'unsafe-inline'` in `script-src` | Info | — | Acceptable for a static site. A strict nonce-based CSP needs `proxy.ts` (Next 16's middleware) and forces dynamic rendering, which isn't worth it here. | — |

**Forms:** there are none, so there's no validation, spam, or sanitisation
surface. Keep `mailto:`. If you ever add a form, use a provider such as Netlify
Forms with a honeypot field, server-side validation, and rate limiting.

Recommended headers (`next.config.ts`):

```ts
const isDev = process.env.NODE_ENV !== "production";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws: wss:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];
```

`preload` is deliberately left off HSTS: joining the browser preload list is
hard to undo. After deploying, check the result with `curl -I` or
securityheaders.com.

---

## 7. Responsive audit

Assessed from the CSS at each width. These are code-level findings, not device
tests.

| Width | Observation | Fix | Status |
| --- | --- | --- | --- |
| **320 px** | Top bar fits (~285 px of controls). Experience rows keep the date column `nowrap` ("July 2024 — August 2026" ≈ 160 px), squeezing titles to ~120 px. | Stack the date under the title at ≤ 480 px | Done |
| **375 px** | Same squeeze, milder. Hero links wrap into a tight cluster of small targets. | Stack rows; hero CTA buttons | Done |
| **768 px** | Falls in the mobile layout, where `.projects-grid` is forced to **one column**, so a 720 px-wide card with a huge 16:9 image is shown on tablets | Drop the override; `auto-fill, minmax(260px, 1fr)` already gives 1 column on phones and 2 on tablets | Done |
| **≤ 768 px** | Modal uses `height: 100vh`, so iOS Safari hides the bottom behind its toolbar. Top-bar height is hard-coded three times (`59px`, `67px`, `MOBILE_TOPBAR_OFFSET = 67`). | `100dvh` with a `100vh` fallback; one `--topbar-height` variable read by both CSS and JS | Done |
| **1024 px** | Sidebar plus 36 px padding leaves ~712 px of content; projects show 2 columns. Fine. | — | — |
| **1440 px** | Content column hugs the sidebar with ~280 px empty on the right. Acceptable. | — | — |
| **1920 px +** | ~760 px of empty space on the right, so the page feels left-heavy | At ≥ 1600 px, shift all sections by one shared offset (left edges stay aligned) | Done |

Touch targets: mobile filter chips are already enlarged (good). Hero links and
the "GH"/"Details" mini-buttons are borderline. See A6.

---

## 8. Content review

The content is **real, specific and honest**. That's rarer than polish, and it
is your biggest asset. The production systems (exam management, HEMIS
integration, a national news portal) are genuinely strong material. What's
missing is **evidence and scale**.

> Nothing below should be published unless it's true and you can back it up.
> `<angle brackets>` mark facts only you can supply.

**Hero / about** (current: name + tech list + two bio paragraphs):

> **Harikrishna Gautam**
> Software Developer · Kathmandu, Nepal
> I build and run production web systems for universities and publishers:
> examination management, national data integrations and bilingual news, in
> C#/ASP.NET Core, Laravel and SQL Server.
> **[Download CV]** **[Email me]** · GitHub · LinkedIn

**Availability.** Your latest role is listed as *July 2024 — August 2026*, and
it's now December 2026. If you're looking, say so in the hero ("Open to
software developer roles, remote or Kathmandu"). If you've started somewhere
new, add it. Either way, recruiters notice the gap. → **Your call**

**Projects.** Every project needs four things: *problem, your role, a decision you
made, and a verifiable result*. The fields already exist (`problem`, `role`,
`challenges`, `outcomes`) but are all empty. Example structure for EMIS:

> **Problem:** Exam registration, scheduling and results across Far Western
> University's `<N>` affiliated colleges ran on `<previous process>`.
> **Role:** Designed the schema and authorization model; built and deployed the
> ASP.NET Core application; `<solo / team of N>`.
> **Decision:** Policy-based authorization so university, board and college roles
> share one codebase without leaking each other's records.
> **Outcome:** In production since `<month year>`, used for `<N>` exam cycles /
> `<N>` students.

| Project | Missing proof | Your call |
| --- | --- | --- |
| Sankalp Khabar | Public URL (it's a live news site, so link it), a screenshot, readership or article count if you can share it | Add `link`, `thumb` |
| FWU EMIS | Scale (colleges/students/exam cycles), screenshot of a non-sensitive screen | Add `outcomes`, `thumb` |
| HEMIS integration | Number of records or entities loaded, error classes found | Add `outcomes` |
| All three | Source is likely private. Say so ("Private institutional codebase"), which reads better than a missing link. | — |

**Hidden placeholder projects.** `projectCatalog` still contains Weather Dashboard,
Social Media Analytics and Blog Platform. Each has generic copy and a GitHub
link that points at your profile, not a repo. They're hidden by `.slice(0, 3)`
but still shipped. Delete them or replace them with real repos. → **Your call**

**Experience.** CodSoft says "1 month internship" with no date. Add month and
year. → **Your call**

**Skills.** Trim to what you'd happily be grilled on in an interview. MongoDB,
Python, AWS, and Azure appear in no project or job.

**Notes.** The section is built but empty. Two or three short write-ups would do
more for credibility than any visual change (see §11).

---

## 9. Conversion optimisation

Goal: interviews, recruiter contact, client work, credibility.

| Lever | Now | Recommended | Status |
| --- | --- | --- | --- |
| Primary CTA | Only in the last section | "Download CV" and "Email me" in the hero | Done |
| CV visibility | One button, at the bottom | Hero, Contact, and the sidebar on desktop | Done (hero + contact) |
| Availability signal | None | One line in the hero | Your call |
| Social proof | None | Testimonials, quoted **with permission**, from a supervisor or client at FWU or Sankalp Khabar | Your call |
| Trust signals | UGC grant filed under "Certifications" (it's a grant) in an unsorted list | Rename to Awards and keep it first; consider a mention in the bio | Done (sort) / Your call (bio) |
| Evidence | No links or images on projects | Live URL, screenshots, outcomes | Your call |
| Photos of activities and certificates | Being added | Keep them small and compressed | In progress |
| Contact flow | `mailto:` plus phone | Good. Optionally add a "copy email" button for people without a mail client. | Recommendation |

---

## 10. Code quality review

**Strengths:** strict TypeScript, all content in one typed file, empty-state
handling everywhere (sections and fields vanish cleanly), shared `Section`
wrapper, centralised GSAP setup with `gsap.context` cleanup, and a reduced-motion
guard in every animation.

| # | Finding | Type | Fix | Status |
| - | --- | --- | --- | --- |
| C1 | The same 10-line GSAP reveal block (`useIsoLayoutEffect` → `prefersReducedMotion` → `gsap.context` → `scrollTrigger {start: "top 85%", once: true}`) is copied into 9 components | Duplication | One `useScrollReveal(ref, steps)` hook in `lib/gsap.ts` | Done |
| C2 | `buildHomeContacts` and `buildContacts` are ~90% identical | Duplication | One `buildContacts`; the hero and Contact lists pick from its output | Done |
| C3 | `navSections.find(s => s.id === "x")?.label ?? ui.sections` is repeated 9 times. The fallback would label a section "Sections". | Duplication / latent bug | `sectionLabel(id)` helper | Done |
| C4 | Section order is defined twice (`allNavSections` and `page.tsx` JSX) and can drift | Anti-pattern | `page.tsx` renders from `navSections` through a component map | Done |
| C5 | `lib/data.ts` is ~1,250 lines mixing types, content, UI strings, and chip colours | Maintainability | Split into `lib/types.ts` and `content/*.ts`, keeping `lib/data.ts` as a re-export | Recommendation |
| C6 | Dead data: 3 hidden projects, 27 unused `skillColors`, empty `extraContacts`, unused `Profile.location` | Dead code | Remove or use | Your call (projects) / Done (location is used by the hero; `skillColors` removed) |
| C7 | `MOBILE_TOPBAR_OFFSET = 67` duplicates CSS | Magic number | Read `--topbar-height` from CSS | Done |
| C8 | README is stale: says `app/icon.svg` (it's `icon.png`), `profile.svg` avatar (it's `profile.jpeg`), "shown as a circle" (it's square), a `profile.cover` field that doesn't exist, "plain `<img>` tags" (profile and cards use `next/image`), and only Vercel deploys (there's a `netlify.toml`) | Docs drift | Rewrite the affected sections | Done |
| C9 | No automated tests or CI | Process | Add a GitHub Action running `lint`, `tsc` and `build` on PRs. Optionally add Playwright + axe for accessibility regressions. | Recommendation |

---

## 11. Benchmarking against top-tier portfolios

| | Identity in 1st viewport | Experience before projects | Project evidence | Writing | Signature / personality | Social proof |
| --- | :-: | :-: | :-: | :-: | :-: | :-: |
| **Brittany Chiang** | ✅ name, title, one-line pitch in a sticky column | ✅ | ✅ images, links, archive | — | Subtle cursor spotlight | Company names |
| **Lee Robinson** | ✅ | — | ✅ | ✅ core of the site | Minimal, text-first | Large audience |
| **Josh Comeau** | ✅ | — | ✅ | ✅ interactive articles | ✅ playful, distinctive | Courses, readers |
| **Guillermo Rauch** | ✅ | — | — | ✅ essays | Radical minimalism | Track record |
| **Tanay Pratap** | ✅ | — | ✅ | ✅ teaching content | Educator voice | ✅ community |
| **This site (now)** | ⚠️ desktop only | ❌ | ❌ | ❌ (built, empty) | ⚠️ clean but generic | ⚠️ roles listed, not surfaced |

The closest structural match is **Brittany Chiang's** layout: a fixed left
column and a scrolling right column. The differences that matter:

1. **Her left column carries the pitch.** Name, title and a one-sentence
   positioning statement are always visible. Yours carries only name, title,
   and nav, and disappears on mobile.
2. **Experience comes first, and each entry is a mini case study** (2–3
   sentences plus tech tags), with a "View full résumé" link right below.
3. **Every project has an image and a link.**

What all five have that this site lacks:

- **A point of view.** Each of them is known for *something*. Yours could be
  "production systems for Nepali institutions", which is specific, credible, and
  matches your bilingual site and news-portal work.
- **Writing.** Even 3 short posts change how a reader rates you. Topics you
  already have: *testing a national HEMIS API integration*, *policy-based
  authorization for multi-tenant exam data*, *building a bilingual Laravel news
  portal*.
- **Proof of scale.** Numbers, links, screenshots.

What this site does **better** than most portfolios: real bilingual EN/NE
content (rare, and it backs up your localisation work), honest framing of
interests, solid accessibility foundations, structured data, and a
generated share card.

Awwwards-style developer portfolios win on visual concept and motion. For a
backend-leaning engineer applying to Google, Microsoft, Stripe, or Cloudflare,
**clarity and evidence beat spectacle**. Keep the motion subtle and invest in
content.

---

## 12. Decisions needed from you

1. **Brand accent:** monochrome (current CSS) or purple (current theme colour,
   manifest, and share card)? (D5)
2. **Availability line** for the hero, or your current role. (§8)
3. **Phone number:** keep it in the Contact section? The street address is already gone, and the phone is no longer in the hero. (X5)
4. **Hidden placeholder projects:** delete or replace? (§8)
5. ~~Skill chips: monochrome or all coloured?~~ Resolved in design Phase 1. (D4)
6. ~~Body text size: go back to 16 px?~~ Resolved in design Phase 1. (D7)
7. ~~Hover-to-colour on plain text: remove?~~ Resolved in design Phase 1. (D6)
8. **Project evidence:** URLs, screenshots, and numbers you can share. (§8)

---

## 13. What was done and measured results

The code changes were made after the separate photo/certifications session
finished, on top of its work. All of them are uncommitted in the working tree
for you to review.

### Changes

| Area | Change | Files |
| --- | --- | --- |
| Security | `next` and `eslint-config-next` 16.4.2 → 16.5.0; security headers; AVIF | `package.json`, `package-lock.json`, `next.config.ts` |
| Security | Safe inline renderer instead of `innerHTML`; `<`-escaped JSON-LD | `ProjectModal.tsx`, `JsonLd.tsx` |
| A11y | Contrast tokens; 11 px minimum for labels and toggles; theme-button name; `<h3>` entry titles; dialog semantics on lightboxes; `lang-pending` failsafe; `scroll-padding-top`; 24 px hero links; focus returns to the menu button on Escape | `globals.css`, `Sidebar.tsx`, `PhotoStrip.tsx`, `ProjectModal.tsx`, section components |
| UX | Hero role and location line, Download CV / Email me buttons; Experience split from Activities (new `Timeline`); section reorder; "Awards & Certifications" sorted newest first; "Programming Languages"; phone icon; no empty project boxes; CV downloads as `Harikrishna-Gautam-CV.pdf`; city-level location | `Home.tsx`, `Timeline.tsx` (replaces `Activities.tsx`), `data.ts`, `page.tsx`, `Icons.tsx`, `Projects.tsx`, `Contact.tsx`, `Certifications.tsx` |
| Responsive | `--topbar-height`; `100dvh` modal; 2-column project grid on tablets; dates stack ≤ 480 px; shared offset ≥ 1600 px | `globals.css`, `lib/gsap.ts` |
| SEO | Title, description, keywords, and manifest aligned with the real stack; `ProfilePage` JSON-LD derived from data | `lib/site.ts`, `layout.tsx`, `JsonLd.tsx`, `manifest.ts` |
| Perf | rAF-throttled scroll spy; `next/image` photo thumbnails; deferred scroll-animation setup; high-priority hero photo | `Sidebar.tsx`, `PhotoStrip.tsx`, `lib/gsap.ts`, `Home.tsx` |
| Code | `useScrollReveal` (replaces 9 copies); `sectionLabel`; `sectionLabels` + `sectionOrder` (single source of order); one contact builder; `page.tsx` renders from `navSections` | `lib/gsap.ts`, `lib/data.ts`, `app/page.tsx`, components |
| Docs | README corrected and extended (architecture, security, animation rules); this report | `README.md`, `docs/AUDIT.md` |

### Lighthouse, before vs after

Measured on local production builds with Lighthouse 12 (Edge, headless,
default mobile throttling). *Before* is the last commit (`d35423f`, Next
16.4.2). Mobile performance varies by several points between runs, so mobile
figures are the **median of three runs**.

| | Before | After |
| --- | :-: | :-: |
| **Mobile**: performance / accessibility / best practices / SEO | 89 / 96 / 100 / 100 | **92 / 100 / 100 / 100** |
| **Desktop**: performance / accessibility / best practices / SEO | 100 / 96 / 100 / 100 | **100 / 100 / 100 / 100** |
| Page weight (initial load) | 1,662 KB | **382 KB** (−77%) |
| Largest Contentful Paint (mobile, simulated) | 3.17 s | **2.87 s** |
| Total Blocking Time (mobile, simulated) | 238 ms | **189 ms** |
| Longest main-thread task (observed)\* | ~210 ms | **~94 ms** |
| First Contentful Paint (observed, unthrottled)\* | 158 ms | **132 ms** |
| Cumulative Layout Shift | 0 | 0 |

\* From the old code rebuilt on Next 16.5.0. To check that the framework upgrade
wasn't skewing the comparison, the old code was measured on both versions. Its
mobile performance median was 89 on each.

The only accessibility failure before was colour contrast (A1).

**Note on simulated FCP:** Lighthouse's *simulated* mobile FCP went from 0.76 s
to 0.91 s, even though the real (observed) FCP got faster. Before, a 1 MB
activity photo competed for bandwidth, so JavaScript ran after first paint.
Now the page is light enough that scripts arrive and run before first paint, and
Lighthouse's model counts that CPU time toward FCP. Total main-thread work is
unchanged (376 ms vs 375 ms observed).

### Problems found during verification (all fixed)

1. **Hero buttons stuck invisible.** The new Download CV / Email me buttons
   ended at `opacity: 0`. `.cv-btn` had `transition: all`, and that CSS
   transition fought GSAP's staggered entrance tween. All five `transition: all`
   rules now transition only colour and border properties. Confirmed in a real
   browser: hero buttons, the Contact CV button, and the modal close button all
   finish at full opacity.
2. **Hero photo at Low priority.** Switching the deprecated `priority` to
   `preload` dropped the request to Low. It now uses `loading="eager"` +
   `fetchPriority="high"`, as the Next 16 docs recommend, and the request is High
   again.
3. **Longer blocking task.** With the heavy images gone, all scripts arrived at
   once and hydration plus ~20 ScrollTrigger setups ran as one task. Moving
   reveal setup into separate tasks after hydration halved the longest task.

### Verification

- `eslint` and `tsc --noEmit` clean; production build passes with every route
  static (`○`)
- `npm audit --omit=dev`: 0 vulnerabilities
- All seven security headers present on the served page; CSP blocks nothing
  (Lighthouse best practices 100, no console errors)
- No horizontal overflow at 320, 375, 768, 1024, 1440, or 1920 px (Puppeteer)
- Screenshots checked at phone, laptop, and 1920 px widths, with and without
  reduced motion
- Served HTML checked for section order, hero content, title, JSON-LD types,
  and the absence of placeholder boxes

**Not verified:**

- A real iPhone (the `100dvh` fix)
- The Nepali-language and dark-mode layouts, visually (contrast was checked by
  calculation)
- Screen readers by hand
- Whether Netlify applies the `next.config.ts` headers in production. Check
  with `curl -sI https://harikrishnagautam.com.np` after the next deploy.

### Still open

Everything marked **Your call** above, collected in [§12](#12-decisions-needed-from-you).
None of it was changed in this pass.

### Update: design Phase 1 (5 December 2026)

A separate visual design review followed this audit:
[DESIGN-REVIEW.md](DESIGN-REVIEW.md). Its Phase 1 has been implemented, and it
resolved three of the open decisions (skill chips, body text size, text hover).
It also moved the Lighthouse mobile performance median from 92 to **96**, with
accessibility, best practices, and SEO still at 100. The numbers in the table
above are from before that work.
