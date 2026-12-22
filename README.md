# Harikrishna Gautam — Portfolio

A minimal, typographic, CV-style portfolio built with **Next.js (App Router)**.
The design is a monochrome, border-based layout with a fixed sidebar, dark mode,
bilingual **English / Nepali** content, scroll-reveal animations, and a side-panel
modal for project details.

**Lighthouse** (production build, measured 5 December 2026; mobile is the median
of three runs):

| | Performance | Accessibility | Best practices | SEO |
| --- | :-: | :-: | :-: | :-: |
| Mobile | 96 | 100 | 100 | 100 |
| Desktop | 100 | 100 | 100 | 100 |

Two reports sit behind the current state of the site:

- [`docs/AUDIT.md`](docs/AUDIT.md) — full audit: UX, WCAG 2.2, performance,
  SEO, security, responsive, content, and code
- [`docs/DESIGN-REVIEW.md`](docs/DESIGN-REVIEW.md) — visual design review, the
  redesign roadmap, and what has been done so far

## Features

- **Hero built for recruiters**: name, role, and city, plus **Download CV** and
  **Email me** buttons above the fold on every screen size
- **Sidebar layout** with section navigation and active-section highlighting
- **Responsive navigation** — the sidebar collapses into a top bar with a menu
  button on mobile
- **Dark / light theme** toggle persisted in `localStorage` (no flash on load)
- **English / Nepali** language toggle — all copy is bilingual
- **CV-style sections**, in reviewer order: Home, Experience, Projects, Skills,
  Education, Awards & Certifications, Activities, Research, Notes, Languages,
  Contact. Empty sections hide themselves.
- **Project detail modal** with summary, optional image, long-form body, and an
  optional case study (problem, role, technologies, technical decisions,
  outcomes) — empty fields are simply not rendered
- **Research & learning projects** — regular projects can add optional research
  fields (status, question, motivation, approach, methods, datasets, evaluation,
  findings, limitations, references, responsible-practice note)
- **Research interests** — a clearly framed, editable list of topics of
  curiosity (not a claim of expertise)
- **Reading notes** — short, own-words notes on papers and topics, with the
  original source kept separate
- **Project filtering** by technology — filter chips are derived from the
  projects' own tags, and appear once there are 8 or more projects
- **Project thumbnails** — optional image per project; cards without one stay
  compact text cards
- **Proof links** — certificates and event photos are text links that open the
  image in a lightbox, so they back up a claim without cluttering the page
- **One type scale and one content column** — 16 px running text, 22 px section
  headings, lines capped at 68 characters, a single left and right edge
- **Scroll-reveal animations** via GSAP (fully disabled when the visitor prefers
  reduced motion)
- **Accessible (WCAG 2.2 AA)** — semantic landmarks and headings, skip link,
  keyboard-operable modal, lightboxes, filter chips and menu, visible focus rings,
  4.5 : 1 text contrast in both themes, reduced-motion support
- **Search & sharing** — canonical URL, generated Open Graph / Twitter card
  image, `ProfilePage` JSON-LD, `sitemap.xml`, `robots.txt`, web manifest
- **Security headers** — Content-Security-Policy, HSTS, framing protection,
  `nosniff`, Referrer-Policy, Permissions-Policy
- **Zero-CSS-framework styling** — plain CSS with design tokens (CSS variables)

## Tech stack

- [Next.js](https://nextjs.org/) 16 (App Router, Turbopack)
- [React](https://react.dev/) 19
- TypeScript
- Plain CSS (`app/globals.css`) with CSS custom properties
- [GSAP](https://gsap.com/) (ScrollTrigger, ScrollToPlugin, SplitText)
- Lato via `next/font` (downloaded at build time and self-hosted, so there are no
  requests to Google at runtime)
- `next/image` for the portrait and project covers (resized, served as
  AVIF/WebP)

## Getting started

Requires **Node.js 20.9 or newer** (Netlify builds with Node 22).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

| Command         | Description                     |
| --------------- | ------------------------------- |
| `npm run dev`   | Start the development server    |
| `npm run build` | Create a production build       |
| `npm run start` | Run the production build        |
| `npm run lint`  | Lint the project with ESLint    |

### Before you push

```bash
npm run lint && npx tsc --noEmit && npm run build
```

All three should pass with no errors. `npm run build` also type-checks and
confirms every route is still statically prerendered (`○`).

## Project structure

```
portfolio-1/
├── app/
│   ├── globals.css         # Design tokens and all styles
│   ├── layout.tsx          # Metadata, fonts, theme/language bootstrap script
│   ├── page.tsx            # Renders the sidebar + sections in `navSections` order
│   ├── favicon.ico, icon.png, apple-icon.png   # Browser and home-screen icons
│   ├── manifest.ts         # Generates /manifest.webmanifest
│   ├── opengraph-image.tsx # Generated social-sharing image
│   ├── twitter-image.tsx   # Same card, used for Twitter/X
│   ├── robots.ts           # Generates /robots.txt
│   └── sitemap.ts          # Generates /sitemap.xml
├── components/
│   ├── Certifications.tsx  # Awards & certifications, newest first
│   ├── Contact.tsx
│   ├── Education.tsx
│   ├── Home.tsx            # Hero (name, role, CTAs, links) + bio
│   ├── Icons.tsx           # Inline SVG icon set
│   ├── JsonLd.tsx          # ProfilePage / Person / WebSite structured data
│   ├── LanguageProvider.tsx# English/Nepali state (localStorage)
│   ├── Languages.tsx
│   ├── Notes.tsx           # Reading notes (papers, experiments, topics)
│   ├── PhotoLinks.tsx      # Proof links + lightbox (timeline, awards)
│   ├── ProjectModal.tsx    # Slide-in project detail panel + case study
│   ├── Projects.tsx        # Project grid, cards, technology filters
│   ├── Research.tsx        # Research interests
│   ├── ScrollProgress.tsx  # Top progress bar
│   ├── Section.tsx         # Shared section wrapper + heading
│   ├── Sidebar.tsx         # Navigation, theme + language toggles
│   ├── Skills.tsx
│   └── Timeline.tsx        # Dated roles: used for Experience and Activities
├── lib/
│   ├── data.ts             # All site content, section order, and UI strings
│   ├── gsap.ts             # GSAP setup, useScrollReveal, layout helpers
│   ├── og.tsx              # Renders the generated social card
│   └── site.ts             # Canonical URL, SEO title and description
├── public/
│   ├── activities/         # Activity photos
│   ├── certifications/     # Certification photos
│   ├── favicon_io/         # Manifest icons (192px, 512px)
│   ├── projects/           # Project covers
│   ├── profile-portrait.jpg # Portrait shown in the hero (`profile.photo`)
│   ├── profile.jpeg        # Original photo the portrait was cropped from
│   └── resume.pdf          # Downloadable CV
├── docs/
│   └── AUDIT.md            # Full site audit, scores, and open decisions
├── next.config.ts          # Security headers, image formats
├── netlify.toml            # Netlify build settings
├── eslint.config.mjs
├── package.json
└── tsconfig.json
```

## How it works

- **One content file.** `lib/data.ts` holds every piece of content as typed,
  bilingual data. Components only read from it.
- **Section order lives in one place.** `sectionOrder` in `lib/data.ts` sets
  the order of both the page and the navigation. `sectionAvailability` drops
  sections with no content. `app/page.tsx` maps each section id to its component.
- **Static output.** `app/page.tsx` is a server component, and every route is
  prerendered at build time. The sections are client components because the
  language toggle and animations run in the browser.
- **Language** is a tiny external store (`useSyncExternalStore` + `localStorage`)
  in `LanguageProvider.tsx`. An inline script in `layout.tsx` applies the saved
  theme and language before first paint to avoid a flash.
- **Animations** are opt-in per component through `useScrollReveal` in
  `lib/gsap.ts`, and are skipped entirely under `prefers-reduced-motion`.

## Editing content

**All content lives in one file: [`lib/data.ts`](lib/data.ts).** Components only
read from it, so you can add, edit, or remove entries without touching any JSX or
CSS.

### Bilingual values

Every user-facing string is a `Bi` object with an English (`en`) and Nepali
(`ne`) value. The `bi()` helper keeps this concise:

```ts
import { bi } from "@/lib/data";

bi("Projects", "परियोजनाहरू");   // { en: "Projects", ne: "परियोजनाहरू" }
bi("GitHub");                     // both languages use "GitHub"
```

If a Nepali translation is missing, the site falls back to English (`useT()`).

### Profile & contacts

Set your identity and links once in `profile`; the header, sidebar, and contact
section are generated from it:

```ts
export const profile: Profile = {
  name: "Your Name",
  initials: "YN",
  title: { en: "…", ne: "…" },
  subtitle: { en: "…", ne: "…" },
  photo: "/profile-portrait.jpg",                                 // optional
  location: { en: "Kathmandu, Nepal", ne: "काठमाडौं, नेपाल" }, // city level only
  phone: "+977 98…",
  email: "you@example.com",
  github: "https://github.com/you",
  linkedin: "https://linkedin.com/in/you",
  twitter: "https://x.com/you",
  website: "https://example.com",
  resumeUrl: "/resume.pdf",
};
```

Every field except `name`, `initials`, `title`, and `subtitle` is optional.
Remove a link (or set it to `undefined`) and it disappears from the hero and the
contact section, so there are no broken links.

Where each field shows up:

- `photo` → the circular portrait beside your name, and the `image` in the
  JSON-LD. Use a square head-and-shoulders shot on a plain background. Leave it
  unset to show no photo, which is better than a weak one.
- `title` + `location` → the role line under your name (`Software Developer ·
  Kathmandu, Nepal`). `location` is also the locality in the JSON-LD, so keep it
  as "City, Country". This file ships to the browser, so don't put a street
  address here.
- `resumeUrl` and `email` → the hero's **Download CV** and **Email me**
  buttons. The CV downloads as `Your-Name-CV.pdf` (`resumeFileName`).
- `github`, `linkedin`, `twitter` → the small links under the buttons
  (`homeContact`). Only social profiles go here, so they don't compete with
  the two buttons.
- Everything, including phone, website, email, and CV → the Contact section
  (`contacts`).

To add a contact method that isn't part of `profile`, add it to `extraContacts`:

```ts
export const extraContacts: ContactItem[] = [
  { label: bi("Blog"), href: "https://blog.example.com", icon: "globe" },
];
```

Available icons: `mail`, `phone`, `github`, `linkedin`, `twitter`, `globe`,
`resume`.

### Bio

```ts
export const bio: BiList = {
  en: ["First paragraph.", "Second paragraph."],
  ne: ["पहिलो अनुच्छेद।", "दोस्रो अनुच्छेद।"],
};
```

### Projects

```ts
export const projects: Project[] = [
  {
    id: "my-project",              // unique, used as the React key
    name: "My Project",
    date: "2025",
    description: { en: "One-line summary.", ne: "एक-लाइन सारांश।" },
    tags: ["Next.js", "TypeScript"],   // technologies — also drives the filters
    thumb: "/projects/my-project.png", // optional — see "Adding images"
    link: "https://demo.example.com",  // optional — "Live site" button
    github: "https://github.com/you/my-project", // optional — "Source" button
    tldr: { en: "Short intro.", ne: "छोटो परिचय।" }, // shown in the modal

    // Optional case-study fields — rendered only when filled in
    problem: { en: "The need this addresses.", ne: "…" },
    role: { en: "What I designed and built.", ne: "…" },
    challenges: { en: "Key technical decisions.", ne: "…" },
    outcomes: { en: "Verifiable results only.", ne: "…" },

    body: [
      { type: "p", content: { en: "Overview…", ne: "परिचय…" } },
      { type: "h2", content: { en: "Highlights", ne: "मुख्य विशेषताहरू" } },
      { type: "ul", items: { en: ["Point one."], ne: ["पहिलो बुँदा।"] } },
      { type: "hr" },
    ],
  },
];
```

Body blocks can be `p`, `h2`, `ul`, `ol`, or `hr`. Paragraph (`p`) content
supports two inline marks, and nothing else:

```ts
{ type: "p", content: bi("Built with **ASP.NET Core**. See the [live site](https://example.com).") }
```

- `**text**` → bold
- `[label](https://…)` → link (only `http(s)://` and `mailto:` are allowed; other
  schemes such as `javascript:` stay as plain text)

HTML is **not** interpreted. Everything is rendered as escaped text, so content
can never inject markup or scripts.

- `github` / `link` are optional — the corresponding buttons only render when set.
- `thumb` is optional — without it, the card has no image area and stays a
  compact text card.
- Projects past the first **4** are hidden behind a "Show more" button. The
  button is hidden while a filter is active, so all matches stay visible.

### Case study

`problem`, `role`, `challenges`, and `outcomes` are optional bilingual (`Bi`)
strings shown in the detail modal, in that order, between the summary and the
free-form `body`. The `Technologies used` block reuses `tags`. Each block is
skipped when its text is empty, so you can add them one at a time and nothing
ever shows a blank heading.

**Only put something in `outcomes` that you can actually verify** — a public
URL, a published figure you own, or a quote you have permission to use. If you
cannot back it up, leave the field out; it simply will not render. The same
applies to the other case-study fields: do not invent work, metrics, or claims.

### Filtering

**Filters appear only when there are 8 or more projects**
(`FILTER_MIN_PROJECTS` in `components/Projects.tsx`). Below that, a row of
filters is more interface than content, so the section shows just the cards.

Once shown, the filter chips are generated from the
`tags` of every project, ordered by how often each tag is used. Nothing is
hard-coded, so the filters always match your current data. If only one tag
exists the filter row is hidden entirely. Each chip is a real `<button>` with
`aria-pressed`, so it works with the keyboard and the row wraps on mobile.
Selecting a chip shows every project using that technology, updates the result
count, and shows "No projects match this filter." if nothing matches. Click the
active chip again (or "All") to clear the filter.

### Adding or updating a project

1. Open `lib/data.ts` and find `export const projects`.
2. Copy the example above and set `id` to a unique kebab-case string.
3. Fill in `name`, `date`, `description`, `tags`, `tldr`, and `body`.
4. Add the cover image (see below) and set `thumb: "/projects/name.png"`.
5. Add case-study fields whenever you have something concrete and verifiable.
6. Run `npm run dev` and click the project to review the modal.

To update a project, edit its object — nothing else needs to change, and new
`tags` automatically appear as filter chips. To remove one, delete its object;
if it is the last project, the whole section (and its nav link) disappears.

### Project cover image

There is **no upload UI** — this is a static site, so covers are plain files in
the repo:

1. Save the image to `public/projects/` (e.g. `public/projects/yatayat.png`).
2. Set `thumb: "/projects/yatayat.png"` on the project in `lib/data.ts`.

The cover appears on both the project card and the detail modal. Use a 16:9
image (e.g. 1600×900), compressed. If `thumb` is omitted, the card simply has
no image, so covers are always optional.

### Live site & source links

- `link` adds a **"Live site"** button on the card footer and in the modal.
- `github` adds a **"Source"** button in the modal and a compact **"GH"** button
  on the card.
- `links` adds any extra labelled links in the modal (write-ups, demos,
  datasets…).

All three are optional and render only when set.

### Editing a case study

Case-study text lives on the project object, right under `tags`. Keep `problem`
and `role` to a couple of sentences and use `body` blocks (`h2` + `ul`) for
longer detail. To state an outcome, first make sure there is a public source you
can point to, then put that sentence in `outcomes`.

### Research & learning projects

Research and learning work uses the **same `projects` array** — it just fills in
optional research fields. Because they are ordinary projects, they appear in the
grid, respond to the technology filters, and open in the same modal.

```ts
export const projects: Project[] = [
  {
    id: "sec-lab-notes",
    name: "Web Security Lab Notes",
    date: "2025",
    description: bi("Notes from learning web security fundamentals.", "…"),
    tags: ["Security", "Python"],
    status: "in-progress",          // "idea" | "in-progress" | "completed"
    question: bi("What are you trying to find out or learn?"),
    motivation: bi("Why this interests you."),
    approach: bi("How you are going about it."),
    methods: { en: ["Method or tool"], ne: ["विधि वा उपकरण"] },
    datasets: bi("Datasets used or planned."),        // optional
    evaluation: bi("How results are judged."),         // optional
    findings: { en: ["A lesson learned"], ne: ["सिकाइ"] },
    limitations: { en: ["A caveat"], ne: ["सीमा"] },
    ethics: bi("e.g. Testing was performed only in environments I am authorized to use."),
    references: [
      { label: bi("Author, Title, Year"), href: "https://…" }, // href optional
    ],
    links: [{ label: bi("Write-up"), href: "https://…" }],     // optional
    tldr: bi("Short intro shown in the modal."),
    body: [{ type: "p", content: bi("Notes…") }],
  },
];
```

All research fields are optional and render only when they have real text; you
never get an empty label. `status` also shows as a small badge on the card and in
the modal header.

**Responsible practice** — do not imply authorization, safety, or completion you
cannot support:

- **Security work:** fill `ethics` only to state a fact you can stand behind,
  for example that testing was done only in systems you are authorized to use. If
  you have not done the work, leave it blank.
- **AI/ML work:** use `datasets` and `evaluation` to be explicit about data and
  how results were judged, and `limitations` for caveats.
- **Never invent** results, metrics, publications, or credentials. Missing detail
  is better left empty — the field simply will not render.

### Skills

```ts
export const skills: SkillGroup[] = [
  { category: bi("Programming Languages", "प्रोग्रामिङ भाषाहरू"), keywords: ["C#", "PHP"] },
];
```

Each category is one row: the category name, then its keywords as a plain text
list separated by dots, in the order you write them. There are no chips or
per-skill colours. Forty boxes read as noise, while a line of text scans like a
CV. Put the skills you use most first in each list, and keep each list to what
you'd be happy to be interviewed on.

### Education

```ts
export const education: EducationItem[] = [
  {
    institution: bi("University Name"),
    date: bi("2022 — Present"),
    degree: bi("Bachelor's in Computer Science"),
    location: bi("Nepal"),          // optional
    score: bi("GPA 3.8"),           // optional
    coursework: ["Algorithms", "Databases"], // optional
    highlights: { en: ["…"], ne: ["…"] },    // optional
  },
];
```

### Experience and activities

Jobs and internships go in `experience`; conferences, workshops, and community
roles go in `activities`. Both use the same `ActivityItem` shape and the same
`Timeline` component, so they look alike, but jobs get their own section right
after Home, where reviewers look first.

```ts
export const experience: ActivityItem[] = [
  {
    name: bi("Company Pvt. Ltd."),
    role: bi("Software Developer"),
    location: bi("Kathmandu"),
    date: bi("July 2024 — Present"), // give month and year
    highlights: { en: ["What you shipped, and its impact."], ne: ["…"] },
  },
];

export const activities: ActivityItem[] = [
  {
    name: bi("Open Source"),
    role: bi("Contributor"),        // optional
    location: bi("Remote"),         // optional
    date: bi("2023 — Present"),
    link: { label: bi("GitHub"), href: "https://github.com/you" }, // optional
    highlights: { en: ["…"], ne: ["…"] },   // optional
    photos: [                               // optional
      { src: "/activities/workshop.jpg", caption: bi("Workshop") },
    ],
  },
];
```

Photos appear as **text links**, not thumbnails. The link text is the photo's
`caption`, and clicking it opens the image in a lightbox. So write captions
that work as link text: "Certificate of Appreciation — IT Support, February
2025", not "Photo 1". The image only downloads when someone opens it.

### Awards & certifications

```ts
export const certifications: AwardItem[] = [
  {
    year: "2024",
    title: "Full Stack Web Development",
    awarder: "Coursera",
    photos: [                               // optional
      { src: "/certifications/fullstack.jpg", caption: bi("Certificate") },
    ],
  },
];
```

The section is titled "Awards & Certifications" and lists entries **newest
first** by `year`. Entries from the same year keep the order you wrote them in,
so put the one you want seen first at the top. Certificate photos show as text
links under the awarder and open in the same lightbox.

### Languages

```ts
export const languages: LanguageItem[] = [
  { name: bi("English", "अंग्रेजी"), level: bi("Native", "मातृभाषी") },
];
```

### Research interests

A short, clearly framed list of topics you are curious about. Edit
`researchInterests` in `lib/data.ts`:

```ts
export const researchInterests = {
  intro: bi("Topics I want to explore…", "…"),
  note: bi(
    "These are personal interests, not a claim of expertise.",
    "…",
  ),
  interests: [
    {
      title: bi("Cybersecurity", "साइबर सुरक्षा"),
      description: bi("What interests you about it."),
      topics: ["Application Security", "Network Security"], // optional chips
    },
  ],
};
```

- The `note` is shown at the top of the section. Keep it — it makes clear these
  are interests, not professional experience or completed research.
- Emptying `interests` hides the whole section and its nav link.
- Use `title`, `description`, and optional `topics`; no claims of expertise.

### Reading notes

Short, own-words notes about papers, experiments, or technical topics. Edit
`readingNotes` in `lib/data.ts`:

```ts
export const readingNotes = {
  intro: bi("Short notes on what I am reading…", "…"),
  note: bi(
    "Summaries here are in my own words, not the source's text.",
    "…",
  ),
  items: [
    {
      title: "Attention Is All You Need — first read",
      date: "2025-03",
      summary: bi("My own brief summary and takeaways."),
      source: bi("Vaswani et al., 2017"),                 // optional
      href: "https://arxiv.org/abs/1706.03762",           // optional
      topics: ["Transformers", "NLP"],                    // optional
    },
  ],
};
```

- Write `summary` **in your own words** — never paste the source's text. The
  section labels your summary as "My notes" and keeps the `source` separate.
- `source` is the citation text; `href` links to the original work. Either can be
  omitted; if only `href` is set, a "View source" link is shown.
- Emptying `items` hides the whole section and its nav link.

### Interface labels

Button and control text (e.g. "Show more", "Download CV") lives in the `ui`
object at the bottom of `lib/data.ts`. Edit or translate these there.

### Hiding a whole section

There is nothing to configure. Sections are driven by their data:

- Remove every entry of a section (e.g. empty `certifications`) and it vanishes
  from both the page and the navigation.
- `sectionAvailability` (in `lib/data.ts`) records which sections have content,
  and `navSections` is built from it in `sectionOrder` order.

### Reordering or adding sections

- **Reorder:** change `sectionOrder` in `lib/data.ts`. The page and the nav
  both follow it.
- **Add a section:** add its id to `SectionId`, a label to `sectionLabels`, a
  position in `sectionOrder`, and an entry in `sectionAvailability`. Then map
  the id to a component in `app/page.tsx`. TypeScript flags a missing label,
  availability entry, or component, because each is a `Record<SectionId, …>`.
  `sectionOrder` is a plain list, so if you forget the id there, the section
  silently won't render.

## Adding images

Put files in `public/` and reference them from the site root (no import needed).

| What               | Folder / file            | Reference                                        | Recommendation                         |
| ------------------ | ------------------------ | ------------------------------------------------ | -------------------------------------- |
| Project cover      | `public/projects/`       | `thumb: "/projects/name.png"`                    | 16:9 (e.g. 1600×900), compressed       |
| Activity photo     | `public/activities/`     | `photos: [{ src: "/activities/x.jpg", … }]`      | Shown only in the lightbox; ≤2000px wide, compressed |
| Certification photo| `public/certifications/` | `photos: [{ src: "/certifications/x.jpg", … }]`  | Shown only in the lightbox; ≤2000px wide, compressed |
| Portrait           | `public/profile-portrait.jpg` | `profile.photo`                             | Square head-and-shoulders, plain background, at least 336px; shown as a 112px circle (96px on phones) |
| Résumé             | `public/resume.pdf`      | `profile.resumeUrl`                               | PDF                                    |

The portrait and project covers on cards go through `next/image`. They're
resized to the size they're displayed at and served as AVIF or WebP, so large
originals don't slow the page down. The project modal and the lightboxes show
the original file, so keep originals compressed (≤ 2000 px wide, a few hundred
KB).

The current portrait is a tight crop of `public/profile.jpeg`, an event photo.
It works, but a portrait taken on a plain background would look better. To
swap it, save the new square image and point `profile.photo` at it.

## Theming

Colors and spacing tokens are defined in the `:root` and `.dark` blocks at the
top of `app/globals.css` (`--bg`, `--text-primary`, `--border`, `--accent`, …).
Change them there to reskin the whole site; both themes use the same variable
names.

- **Keep text at 4.5 : 1 contrast or better** against every background it sits
  on (`--bg`, `--bg-secondary`, `--bg-sidebar`). `--text-muted` is tuned to just
  clear that in both themes, so don't lighten it.
- **Stay on the type scale.** Use these sizes instead of one-off values:

  | Size | Use |
  | --- | --- |
  | 12 px | Uppercase eyebrow labels only |
  | 13 px | Tags and small metadata |
  | 14 px | Metadata: dates, places, secondary links |
  | 15 px | Descriptions inside project cards (narrow columns) |
  | 16 px | Running text |
  | 18 px | Entry titles |
  | 22 px | Section headings |
  | 32–46 px | Your name (`clamp`, scales with the viewport) |

- **Cap running text at `--measure` (68 characters).** Paragraphs and bullet
  lists use it, so lines stay readable however wide the column is.
- **One content column.** Every `.section` is 1040 px wide with 920 px of
  content, so the page has a single left and right edge. Sections are separated
  by space and their heading, not by divider lines.
- **Only interactive elements react to hover.** Don't add hover styles to
  paragraphs, headings, or list items: a hover response tells people something
  is clickable.
- `--topbar-height` is the height of the fixed mobile top bar. CSS uses it for
  layout and scroll offsets, and `lib/gsap.ts` reads it for smooth scrolling.
  Change it in one place only.
- The browser theme colour lives in three places that must match:
  `themeColor` in `app/layout.tsx`, `theme_color` in `app/manifest.ts`, and the
  accent bar in `lib/og.tsx`.

## Animations

Scroll-in animations use the `useScrollReveal(ref, steps)` hook from
`lib/gsap.ts`:

```tsx
const rootRef = useRef<HTMLDivElement>(null);
useScrollReveal(rootRef, [
  { targets: ".skill-row", vars: { autoAlpha: 0, y: 32, duration: 0.6, stagger: 0.1 } },
]);
```

- Each step animates matching elements inside `rootRef` **from** `vars` once,
  when the section scrolls into view. Steps that match nothing are skipped.
- Setup runs in its own task after hydration, which keeps the page's longest
  main-thread task short (good for Total Blocking Time).
- Everything turns off for visitors who enable "Reduce motion" in their OS.
- The hero (`Home.tsx`), sidebar, project cards, and modal have their own
  timelines.

**Don't put `transition: all` on anything GSAP animates.** A CSS transition on
`opacity` or `transform` fights GSAP's inline styles and can leave an element
stuck invisible (this happened to the hero buttons during development).
Transition only the hover properties (`color`, `background-color`,
`border-color`), as the existing rules do.

**In dialogs, animate `opacity`, not `autoAlpha`, on the overlay and the close
button.** `autoAlpha` starts an element at `visibility: hidden`, and a hidden
element can't take focus. The dialog would then open without moving keyboard
focus into it. The project modal and the lightboxes follow this rule.

## Accessibility

Targets WCAG 2.2 AA; Lighthouse accessibility score is 100.

- Semantic landmarks (`aside`, `main`, `nav`, `section`), one `<h1>`, `<h2>`
  section headings, and `<h3>` for each entry (job, degree, award, project
  detail), so screen-reader users can jump between them
- Text contrast of at least 4.5 : 1 in both themes
- Keyboard-operable project modal, lightboxes, and mobile menu (Escape to
  close, focus moved in and restored on close, focus trap in the modal)
- On mobile, focused elements and anchor jumps stop below the fixed top bar
  (`scroll-padding-top`, WCAG 2.4.11)
- Controls are at least 24 px tall (WCAG 2.5.8), and visible button text is
  part of each accessible name (WCAG 2.5.3)
- "Skip to content" link, visible `:focus-visible` outlines
- `prefers-reduced-motion` respected in both CSS and JS
- Bilingual `lang` attribute on `<html>` follows the selected language. The
  flash guard for Nepali visitors reveals the page after 1.5 s even if
  JavaScript fails.

## SEO & sharing

- `lib/site.ts` holds the page title (keep it ≤ 60 characters) and meta
  description (≤ 160). Keep both in line with what the page actually shows.
- `app/layout.tsx` wires them into the canonical URL and the Open Graph /
  Twitter fields.
- `components/JsonLd.tsx` emits a `ProfilePage` whose `mainEntity` is a
  `Person`, plus the `WebSite`. Job title, location, languages, schools, skills,
  and social profiles are all derived from `lib/data.ts`, so they never drift.
- The social card image is **generated at build time** from your existing
  `profile` data (`lib/og.tsx` → `app/opengraph-image.tsx` and
  `app/twitter-image.tsx`), so there is no image asset to upload or maintain.
- `app/sitemap.ts` produces `/sitemap.xml` (one entry, since this is a single
  page) and `app/robots.ts` produces `/robots.txt`.
- The canonical host lives in `lib/site.ts` and is used by `metadataBase`, the
  sitemap, robots, and the generated card image. Override it per environment
  with the `NEXT_PUBLIC_SITE_URL` environment variable if needed.
- Everything on the card comes from data you already entered (name, job title,
  domain) — nothing is invented.

## Security

The site is static, with no forms, API routes, cookies, or third-party scripts,
so the attack surface is small. What's in place:

- **HTTP security headers** on every response, set in `next.config.ts`:
  - `Content-Security-Policy`: everything locked to this origin, with no
    plugins, frames, or foreign form targets
  - `Strict-Transport-Security` (2 years, no `preload`)
  - `X-Frame-Options: DENY`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy` (camera, mic, location, and similar all off)
  - `Cross-Origin-Opener-Policy: same-origin`
- **No raw HTML from content.** Project paragraphs use the safe inline renderer
  (see [Projects](#projects)). JSON-LD escapes `<`, so no data value can close
  its `<script>` tag.
- **External links** use `rel="noopener noreferrer"`.
- **Dependencies:** `npm audit --omit=dev` is clean on Next.js 16.5.0.

`script-src` allows `'unsafe-inline'` because Next.js inlines its hydration
payload, and this site inlines its theme script and JSON-LD. A nonce-based CSP
would need `proxy.ts` and would give up static prerendering. See
`node_modules/next/dist/docs/app/guides/content-security-policy.md`.

If you add a third-party service (analytics, embeds, a form provider), add its
origin to the matching CSP directive in `next.config.ts`, or the browser will
block it.

## Deployment

The repo includes `netlify.toml` for [Netlify](https://www.netlify.com/)
(Next.js runtime, Node 22). [Vercel](https://vercel.com/) or any host that runs
Next.js works too:

```bash
npm run build
npm run start
```

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) runs lint and a
build on every pull request, and deploys `main` to Netlify once both pass. It
needs two repository secrets (Settings → Secrets and variables → Actions):

- `NETLIFY_AUTH_TOKEN` — a Netlify personal access token
- `NETLIFY_SITE_ID` — the project ID from the Netlify project's settings

If the repo is also connected in Netlify, stop its automatic builds there so
each push doesn't deploy twice.

Set `NEXT_PUBLIC_SITE_URL` for preview deployments so canonical URLs, the
sitemap, and the share card point at the right host.

After each deploy, check the headers are present:

```bash
curl -sI https://harikrishnagautam.com.np | grep -iE "content-security|strict-transport|x-frame"
```

## Contact

- Email: hrkshnagtm@gmail.com
- GitHub: [Harikrishna-HG](https://github.com/Harikrishna-HG)
