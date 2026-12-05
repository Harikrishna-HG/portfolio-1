# Design review — UI/UX and visual design only

**Date:** 5 December 2026
**Reviewed:** the current working tree, rendered in a real browser (Edge) and
screenshotted at 1440 px, 768 px, and 390 px, in light and dark themes, plus the
project modal, the mobile menu, and Nepali mode. Motion was judged from the
animation code, not watched.
**Scope:** design quality only. Code, SEO, security, and performance are in
[AUDIT.md](AUDIT.md).

> **Status:** Phase 1 of the roadmap is implemented. See
> [Phase 1 results](#phase-1-results-implemented-5-december-2026). Sections 1–5
> describe the site *before* Phase 1 and are kept as the record of the review.
> The scores have not been re-graded.

---

## 1. Verdict

The site looks like a **well-formatted résumé, not a designed product**. It is
clean, legible, and nothing is broken. But nothing on it is memorable, and
several details make it look unfinished: a snapshot for a profile photo, 11 px
section headings, text-only project boxes, rainbow skill chips, and phone
photos of paper certificates.

Engineering quality is well ahead of design quality. A recruiter will find what
they need. A designer at Stripe or Linear would close the tab within seconds,
and a hiring manager comparing it against a strong portfolio would read it as
"junior".

| Rating | Score |
| --- | :-: |
| Modernity | **4 / 10** |
| Premium feel | **3 / 10** |
| Professionalism | **6 / 10** |
| Recruiter appeal | **5 / 10** |
| **Overall design** | **46 / 100** |

Scores by area (out of 10):

| Area | Score | | Area | Score |
| --- | :-: | --- | --- | :-: |
| First impression | 4 | | Hero section | 5 |
| Visual hierarchy | 4 | | Project showcase | 3 |
| Typography | 4 | | Card design | 3 |
| Colour palette | 4 | | Buttons and CTAs | 5 |
| Spacing and whitespace | 5 | | Mobile | 6 |
| Layout consistency | 5 | | Modern design trends | 3 |
| Navigation | 5 | | Premium feel | 3 |

> The earlier audit scored visual design 7/10 after fixes. That was graded on
> "is it clean and does it work". Against the bar set for this review (Stripe,
> Linear, Vercel, Apple), and after looking at every screen, 7 was too generous.

### What already works (keep it)

- **The skeleton is right.** A fixed identity column with scrolling content is
  the same structure Brittany Chiang uses.
- **Restraint.** There are no gimmicks, carousels, or stock illustrations.
- **Dark mode** is the better-looking theme and is properly built.
- **The hero now answers who, what, where** and has two clear actions.
- **Real bilingual content** is rare and could become a signature.
- **A consistent 1 px rule language** gives the page some order.

---

## 2. Review by area

Each issue lists what is wrong, why it hurts, the fix, and a concrete spec.

### First impression

**F1. The first screen has no focal point.**
- **Wrong:** At 1440 px the first viewport is a 90 px photo, a 28 px name, and
  small grey text in the left 60% of the screen. The right ~280 px is empty.
- **Why it hurts:** A visitor decides in a few seconds whether this is a serious
  professional. Nothing here signals craft or confidence. It reads as a
  document.
- **Fix:** Give the hero one dominant element (the name and a one-line pitch)
  and let it breathe.
- **Spec:** Name `clamp(36px, 5vw, 52px)`, weight 600–700. Pitch sentence at
  18–20 px, max 55 characters per line. At least 96 px of space above the name
  on desktop. Move the stack line below the buttons, or drop it.

### Visual hierarchy

**H1. The type scale is flat, and the headings are the smallest text.**
- **Wrong:** Name 28 px, role 16 px, everything else 11–15 px. Section headings
  are 11 px grey uppercase labels. Entry titles (15–16 px) barely differ from
  body text (14 px).
- **Why it hurts:** The eye can't tell what matters. Scanning for "Projects"
  means hunting for a tiny label.
- **Fix:** Use a real scale with clear steps, and make section headings
  headings.
- **Spec:** 13 / 14 / 16 / 18 / 22 / 28 / 44. Section headings 22 px, weight
  600, primary colour. If you like the label look, keep a 12 px uppercase
  eyebrow *above* the heading, not instead of it.

**H2. Every section has the same visual weight.**
- **Wrong:** Experience, Projects, Awards, Languages, and Research all use the
  same pattern: tiny label, rule, rows.
- **Why it hurts:** Your best material (two production systems) looks exactly
  as important as "Hindi: Conversational".
- **Fix:** Three tiers. Tier 1 (Experience, Projects) gets the most space and
  the richest treatment. Tier 2 (Skills, Education, Awards) is compact. Tier 3
  (Languages, Research) shrinks to a line or leaves the page.
- **Spec:** Languages becomes one line in Contact or About: "Nepali (native) ·
  English (professional) · Hindi (conversational)".

### Typography

**T1. The typeface and sizes are dated and too small.**
- **Wrong:** Lato throughout, with body at 14 px, nav and tags at 12 px, and
  hero links and labels at 11 px. The name uses weight 900 with tight tracking,
  so the letters look heavy and crowded.
- **Why it hurts:** Lato is strongly associated with 2013–2016 templates. Small
  grey text reads as timid and tires the reader, more so in Devanagari.
- **Fix:** Move to a current UI typeface, raise the body size, and lighten the
  name.
- **Spec:** Inter (variable) via `next/font`, with Noto Sans Devanagari for
  Nepali. Body 16 px / 1.6. Secondary text 14 px minimum. Nothing below 13 px.
  Name weight 600–700, tracking −0.02em. Dates use
  `font-variant-numeric: tabular-nums`.

**T2. Lines of text are too long.**
- **Wrong:** The bio is capped at 70 characters, but experience bullets and
  research descriptions run to roughly 115 characters per line on desktop.
- **Why it hurts:** Past about 75 characters the eye loses its place on the
  return. The bullets are the most important text on the page.
- **Fix:** One measure for all prose.
- **Spec:** `max-width: 68ch` on every paragraph and list.

**T3. Uppercase is overused and inconsistent.**
- **Wrong:** Seven different uppercase treatments (sidebar name, "SECTIONS",
  section labels, buttons, skill categories, skill chips, modal headings), each
  with different size and tracking. Skill chips mix bold uppercase with regular
  mixed case in the same row.
- **Why it hurts:** Uppercase is for emphasis. Used everywhere, it becomes
  noise, and the mix looks accidental.
- **Fix:** One uppercase style, used only for eyebrow labels.
- **Spec:** 12 px, weight 600, tracking 0.08em, secondary colour. Buttons,
  chips, and modal headings go sentence case.

### Colour palette

**C1. There is no colour identity, and colour appears where it matters least.**
- **Wrong:** The UI is black, white, and grey with no accent. The only colours
  on the page are 13 arbitrary skill-chip hues and uncontrolled certificate
  photos. The browser theme colour is still purple (`#8000ff`).
- **Why it hurts:** Monochrome can look premium (Vercel does it), but only when
  type and spacing are flawless. Here it reads as unstyled. Meanwhile the
  loudest elements are the least important ones.
- **Fix:** A neutral scale plus exactly one accent, used sparingly: links,
  active nav, focus ring, primary button.
- **Spec:** See the tokens in [§7](#7-proposed-design-tokens). Set the theme
  colour, manifest, and share card to match.

**C2. Plain text changes colour on hover.**
- **Wrong:** Every paragraph, heading, and list item darkens when the pointer
  passes over it.
- **Why it hurts:** A hover response means "this is clickable". The whole page
  flickers as the cursor moves, and real links become harder to spot.
- **Fix:** Remove it. Only interactive elements react to hover.
- **Spec:** Delete the `p:hover, li:hover, h1:hover…` rules.

### Spacing and whitespace

**S1. Tight clusters sit next to large gaps.**
- **Wrong:** The hero packs name, role, stack, buttons, and five links into
  about 150 px. In Education, the "Graduated in 2024…" line sits about 4 px
  under the coursework tags. Elsewhere there are 130 px voids between sections.
- **Why it hurts:** Whitespace only feels deliberate when it follows a system.
  Random gaps read as unpolished.
- **Fix:** One spacing scale, applied by rule.
- **Spec:** 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96. Between sections 96 px.
  Heading to content 24 px. Between entries 32 px. Inside an entry 8–12 px.

**S2. The right third is empty, and the dividers are ragged.**
- **Wrong:** At 1440 px, content stops around 1100–1160 px. Rules inside
  sections end at 1100 px, section dividers at 1160 px, and the Projects
  divider at 1340 px, with cards ending at 1280 px.
- **Why it hurts:** The page feels left-heavy, and the changing right edge
  looks like a bug.
- **Fix:** One content column with one right edge. Centre the whole layout in
  the viewport.
- **Spec:** Layout max-width 1200 px, centred: 280 px identity column + 64 px
  gap + content. Prose 68ch. Projects may use the full content width. Dividers
  span the content column only, or go away.

### Layout consistency

**L1. Static tags look exactly like buttons.**
- **Wrong:** There are five bordered-rectangle styles: tags, filter chips,
  "Details" mini-buttons, CTA buttons, and colour chips. On a project card, the
  "ASP.NET Core" tag (not clickable) and "Details" (clickable) look identical.
- **Why it hurts:** Users can't tell what is clickable. That is the most basic
  job of UI styling.
- **Fix:** Three clearly different components.
- **Spec:**
  - **Tag** (static): no border, soft grey fill, 13 px, radius 6 px.
  - **Button**: filled or outlined, 14 px, weight 500, radius 8 px, 40 px tall.
  - **Link**: accent colour or underline, with an arrow for outbound links.

**L2. Similar content uses different patterns.**
- **Wrong:** Experience puts the date on the right. Awards puts the year in a
  left column. Photo captions are centred while everything else is
  left-aligned. Orphans appear at several sizes: the "Website" link alone on a
  row at 390 px, a third project card alone in a row at 768 px, "Hindi" alone
  in the languages grid on phones.
- **Why it hurts:** Each inconsistency is small. Together they say nobody
  checked.
- **Fix:** One timeline pattern for every dated list. Left-align captions.
  Design grids for the real item counts.
- **Spec:** Date in a fixed 120 px left column on desktop, above the title on
  mobile, for Experience, Education, and Awards alike.

### Navigation

**N1. The sidebar has too many items in type that is too small.**
- **Wrong:** Ten nav items at 12 px grey under a "SECTIONS" label. The sidebar
  repeats your name and title 200 px away from the same text in the hero. The
  language and theme controls are heavy bordered boxes with uppercase labels.
- **Why it hurts:** Ten equal items means nothing is prioritised. Duplicate
  identity wastes the most valuable spot on the screen.
- **Fix:** Put the identity (name, role, pitch, buttons, socials) *in* the
  sidebar and remove it from the content column, as Brittany Chiang does. Cut
  the nav.
- **Spec:** Four or five items at 14 px: Experience, Projects, Skills,
  Education & Awards, Contact. Remove "SECTIONS". Theme and language become two
  small icon buttons next to the social icons.

**N2. The mobile top bar is cluttered.**
- **Wrong:** "HG", a hamburger, an EN/NE switch, and a "DARK MODE" text button:
  three bordered boxes in a 56 px bar.
- **Why it hurts:** It's the first thing phone visitors see, and it looks like
  a settings panel.
- **Fix:** Name on the left, menu button on the right. Move theme and language
  into the menu.
- **Spec:** Bar 56 px, full name at 15 px weight 600, one 40 px icon button.
  Menu items 18 px with 48 px rows.

### Hero section

**HE1. The profile photo undermines everything around it.**
- **Wrong:** A 90 px square crop of a full-body event photo, taken in front of
  a busy conference banner. Your face is about 15 px wide. It has a hard border
  and square corners.
- **Why it hurts:** It is the first image anyone sees, and it says "cropped
  from a group event". No other single element costs you as much credibility.
- **Fix:** Replace it with a head-and-shoulders portrait on a plain background
  with good light. If you don't have one, remove the photo. No photo beats a
  weak one.
- **Spec:** 112–128 px, circle or 20 px radius, no border, face filling about
  60% of the frame.

**HE2. There is no pitch, only keywords.**
- **Wrong:** Under the role sits "C# / ASP.NET Core • PHP / Laravel • SQL
  Server / MySQL" in 12 px grey. Then come two buttons and five small links,
  including your phone number and a "Website" link to the page you're on.
- **Why it hurts:** A keyword line tells me your tools, not your value. Seven
  competing actions dilute the two that matter.
- **Fix:** One sentence saying what you build and for whom. Two buttons. Three
  icon links.
- **Spec:** Pitch at 18–20 px, for example: "I build and run production web
  systems for universities and publishers." Keep Download CV and Email me.
  GitHub, LinkedIn, and X become 20 px icons. Remove the phone number and
  "Website" from the hero.

### Project showcase

**P1. There are 16 filter chips for 3 projects.**
- **Wrong:** Two rows of filters and a "3 PROJECTS" counter sit above three
  cards. On a phone the filters fill half a screen before the first project.
- **Why it hurts:** It's interface for a problem that doesn't exist. It pushes
  your work down and makes the section look like an admin table.
- **Fix:** Remove the filters and the counter until you have about eight
  projects.
- **Spec:** None needed. The heading is followed directly by the projects.

**P2. The projects show no proof.**
- **Wrong:** Three text-only boxes with no screenshot, no link, and no outcome.
  The detail panel adds one sentence and four bullets, so it is about 60%
  empty. All three projects have equal weight.
- **Why it hurts:** This is the section that gets people hired, and it is the
  weakest on the page. Text-only cards look like placeholders.
- **Fix:** Turn each project into a small case study. Lead with the strongest
  one at full width.
- **Spec:** Per project:
  - A 16:10 cover: a real screenshot, or a designed cover if the system is
    private.
  - A one-line outcome ("Runs exam registration for `<N>` colleges").
  - At most three tags.
  - A status badge: "Live" with a link, or "Private institutional codebase".

  The detail view needs problem, role, a key decision, a result, and two or
  three images. If you can't fill it, drop the modal and put everything on the
  card.

### Card design

**CA1. The cards read as wireframes.**
- **Wrong:** 1 px grey border, square corners, no image, no elevation, and a
  faint background change on hover. Only the title and a tiny "Details" button
  are clickable. That button's vertical position differs from card to card.
- **Why it hurts:** A card should invite a click. These look like table cells.
- **Fix:** Make the whole card one link with a clear hover state.
- **Spec:** Radius 12 px. Border `--border`. On hover: border darkens, the card
  lifts 2 px with a soft shadow, and an arrow icon next to the title shifts 2 px
  up and right. Padding 20–24 px. Title 18 px weight 600. Footer pinned to the
  bottom so cards align.

### Buttons and CTAs

**B1. The button style is dated and small.**
- **Wrong:** 12 px uppercase with wide tracking, 1.5 px borders, square
  corners, about 33 px tall on desktop.
- **Why it hurts:** It looks like 2014 flat UI. Small buttons feel hesitant.
- **Fix:** A modern button with normal case and comfortable size.
- **Spec:** 14–15 px, weight 500, sentence case, 40–44 px tall, 16–20 px
  horizontal padding, radius 8 px. Primary is filled. Secondary has a 1 px
  border. Press state scales to 0.98.

**B2. The page ends without a close.**
- **Wrong:** Contact is a "Download CV" button over a row of links that
  includes "Resume" again, plus the phone and email. There is no heading
  sentence and no footer. The page just stops.
- **Why it hurts:** The end of the page is where a convinced visitor acts.
  Nothing invites them to.
- **Fix:** A short closing block and a minimal footer.
- **Spec:** Heading at 28 px ("Let's talk"), one sentence about what you're
  open to, one primary button ("Email me"), your email as copyable text, and
  icon links. Footer: one 13 px line with name, year, and "Built with Next.js".

### Mobile

**M1. The page is more than nine screens long.**
- **Wrong:** At 390 px the page is 7,884 px tall. The project filters, 40
  skill chips, and certificate photos account for most of it.
- **Why it hurts:** Nobody scrolls nine screens of a portfolio on a phone. They
  leave before reaching Contact.
- **Fix:** Remove the filters, trim skills, turn certificate images into text
  links, and compress Languages. Aim for five screens or fewer.
- **Spec:** See P1, CB1, CB2, and H2.

**M2. Text and tap targets are small.**
- **Wrong:** Tags are 12 px, hero links 11 px, and menu items 12 px.
- **Why it hurts:** It's hard to read at arm's length and easy to mis-tap.
- **Fix:** Raise the mobile minimum sizes.
- **Spec:** Body 16 px, secondary 14 px, tap targets 44 px.

### Content blocks

**CB1. Skills look like confetti.**
- **Wrong:** 40 skills in two chip styles and 13 colours. C# is a purple
  uppercase chip and PHP is a grey outlined tag, in the same row.
- **Why it hurts:** It is the most template-looking part of the site. The
  colours mean nothing, and 40 items say "I listed everything".
- **Fix:** One neutral style and fewer items, split by confidence.
- **Spec:** Two groups in plain text or neutral tags: "Core" (8–10 skills you
  use daily) and "Also work with" (8–10 more). No colour.

**CB2. The certificate photos make the site look like a scrapbook.**
- **Wrong:** Phone photos of paper certificates (blue-tinted, skewed),
  social-media "Congratulations!" graphics, and a group photo appear as
  thumbnails under Awards and Activities.
- **Why it hurts:** These are the only images on the site, and they are the
  lowest-quality visuals on it. They pull the tone toward "student
  achievements".
- **Fix:** Take the images out of the page flow. Keep the proof one click away.
- **Spec:** A "View certificate" text link with an arrow on each entry, opening
  the existing lightbox. Merge Activities into Awards as one compact list. Lead
  with the UGC startup grant. Cut low-signal entries such as workshop
  attendance.

**CB3. The UI apologises for you.**
- **Wrong:** The Research section opens with a bordered note: "These are
  personal interests, not a claim of professional expertise…". CodSoft's date
  reads "1 month internship".
- **Why it hurts:** Honesty is good, but a visual disclaimer box draws the eye
  to a weakness.
- **Fix:** Rename the section "Currently learning" and drop the note. The title
  does the same job without the apology. Give CodSoft a real month and year.
- **Spec:** One heading and three short lines, with no box.

### Modern design trends

**MT1. Everything animates in.**
- **Wrong:** In the code, every block has an entrance animation. The photo
  scales and rotates in with a bounce, the name animates letter by letter,
  labels un-blur, and skill chips pop with overshoot.
- **Why it hurts:** Animating everything was a 2018 trend. Bounce and rotation
  read as playful, which fights the sober monochrome look. Premium sites move
  very little.
- **Fix:** One quiet reveal, used once per section. Spend the motion budget on
  hover feedback.
- **Spec:** Fade plus 8–12 px upward translate, 300–400 ms, ease-out, no
  stagger longer than 60 ms. No bounce, rotation, blur, or letter-splitting.
  Hover transitions 150 ms.

**MT2. Square corners and 1 px boxes read as unstyled.**
- **Wrong:** Zero border radius everywhere, with grey 1 px boxes around tags,
  cards, toggles, and the languages grid.
- **Why it hurts:** A sharp-cornered system can look editorial, but it needs
  strong typography to carry it. With small Lato text it looks like default
  browser styling.
- **Fix:** A small radius scale and fewer boxes. Use spacing and type to group
  things before reaching for borders.
- **Spec:** Radius 6 / 10 / 16 px. Remove borders from tags and the languages
  grid.

### Premium feel

**PR1. Nothing here is distinctive.**
- **Wrong:** Remove the name and this could be anyone's site.
- **Why it hurts:** Top portfolios are remembered for one thing: Brittany
  Chiang's spotlight, Josh Comeau's playfulness, Lee Robinson's writing.
- **Fix:** Pick one signature detail and execute it well.
- **Spec:** Your natural one is the bilingual switch. Make English/नेपाली a
  visible, polished feature (a proper segmented control with both scripts and a
  smooth crossfade), and pair it with good Devanagari typography. It also backs
  up your localisation work.

---

## 3. Benchmark comparison

| | Top portfolios | Your site |
| --- | --- | --- |
| **Brittany Chiang** | Same two-column skeleton. Large name, role, and a one-line pitch in the fixed column. Three nav items. One accent on a dark navy. Every experience and project row is a full hover card with an arrow. Project thumbnails. | 28 px name. Ten nav items at 12 px. No accent. Partial click targets. No thumbnails. Identity duplicated in sidebar and hero. |
| **Lee Robinson** | Radical minimalism: almost no boxes, just type with a tight measure and plain links. | Minimal in colour but busy in components: boxes, chips, rules, and filters everywhere. |
| **Josh Comeau** | Strong personality: colour, custom illustration, playful interactions that reward exploring. | No personality marker. Motion is generic entrance animation. |
| **Awwwards developer sites** | One bold visual concept, very large type, crafted motion. | No concept. Don't chase this tier. It often costs clarity, and it isn't what backend-leaning hiring panels reward. |

**The direction to take:** Brittany Chiang's structure with Lee Robinson's
restraint. That means a strong identity column, one accent, real hover cards,
large readable type, and far fewer boxes.

---

## 4. Top 10 design problems

1. **No images of your work.** The only visuals are a snapshot avatar and
   certificate photos (P2, HE1, CB2).
2. **The profile photo** is a tiny crop of an event picture (HE1).
3. **Type is small and flat.** Body is 14 px and section headings are 11 px
   labels (H1, T1).
4. **No visual identity:** no accent colour, a dated typeface, square 1 px
   boxes (C1, T1, MT2).
5. **The project section is the weakest part:** 16 filters, three text boxes,
   no proof (P1, P2, CA1).
6. **Static tags and buttons look identical,** and all text reacts to hover
   (L1, C2).
7. **Skills confetti:** 40 items, 13 colours, two styles (CB1).
8. **Certificate scrapbook** in Awards and Activities (CB2).
9. **Too much navigation and page:** ten nav items, duplicate identity, nine
   phone screens (N1, M1, H2).
10. **Loose alignment:** ragged dividers, empty right third, orphans, centred
    captions, no closing section (S2, L2, B2).

## 5. Top 10 highest-impact improvements

Ordered by impact for the effort.

1. **Replace or remove the profile photo.** Ten minutes; the biggest lift per
   minute.
2. **Raise the type scale:** body 16 px, name 44 px, section headings 22 px,
   one 68ch measure.
3. **Remove the project filters and counter.**
4. **Unify chips:** one neutral tag style, 20 skills at most, no colours.
5. **Replace certificate thumbnails with "View certificate" links,** and merge
   Activities into Awards.
6. **Introduce one accent colour and a radius scale,** and separate tags,
   buttons, and links visually.
7. **Move the identity into the sidebar** and cut the nav to five items.
8. **Rebuild project cards** as full-link hover cards with a cover image and a
   one-line outcome.
9. **Switch to Inter** (plus Noto Sans Devanagari), and reduce motion to one
   quiet reveal.
10. **Add a closing contact block and footer,** and centre the layout on wide
    screens.

---

## 6. Redesign roadmap

### Phase 1 — Quick wins (about half a day; no new design needed)

Removes most of the "unfinished" signals.

- New portrait, or no photo
- Body 16 px, name 40–48 px, section headings 22 px, prose capped at 68ch
- Delete the project filters and the "3 projects" counter
- All skills in one neutral tag style; trim to about 20
- Certificate images become text links; captions left-aligned where images stay
- Remove the hover-on-text rules
- Drop the phone number and "Website" from the hero
- Fix the Education spacing; one right edge for all dividers

**Expected result:** overall about 46 → 60.

#### Phase 1 results (implemented 5 December 2026)

| Planned | What was done |
| --- | --- |
| New portrait, or no photo | A head-and-shoulders crop of the existing photo (`public/profile-portrait.jpg`), shown as a 112 px circle. **Stopgap:** the background is still a conference poster. A portrait on a plain background is still worth taking. |
| Type sizes | Running text 16 px, name 32–46 px (was 28), section headings 22 px (were 11 px labels), entry titles 18 px, nothing below 12 px. Paragraphs and bullet lists capped at 68 characters. The name is now Lato Bold instead of Black. |
| Delete project filters and counter | Hidden while there are fewer than 8 projects, then they appear on their own. Not deleted, so the feature isn't lost. |
| Skills: one neutral style, trim to about 20 | One style: each category is a plain text list, with no chips or colours. **Not trimmed:** all 40 skills are still there, because which to cut is a decision about your claims, not about design. The colour map was removed. |
| Certificate images → text links | All 7 photos are now text links (the caption) that open the lightbox. No thumbnails remain in the page. |
| Remove hover on text | Removed. Only interactive elements react to hover. |
| Drop phone and "Website" from the hero | Done. The hero keeps two buttons and three social links. Phone and website remain in Contact. |
| Education spacing; one right edge | Education spacing fixed and given the same rules as other lists. Every section now shares one 920 px content column. Section divider lines are gone; space and the larger headings separate sections. |

Also fixed along the way:

- "Details" buttons now sit on one line across the project cards.
- The modal title no longer starts a line with a dash.
- Selected text was unreadable in dark mode (white on light grey).
- **Dialogs didn't take keyboard focus when they opened.** The entrance
  animation started them at `visibility: hidden`, so `focus()` did nothing. This
  affected the lightbox and the project modal, and was found by testing.

Measured after Phase 1 (local production build):

| | Before Phase 1 | After Phase 1 |
| --- | :-: | :-: |
| Lighthouse mobile performance (median of 3) | 92 | **96** |
| Lighthouse accessibility / best practices / SEO | 100 / 100 / 100 | 100 / 100 / 100 |
| Lighthouse desktop performance | 100 | 100 |
| Page height at 1440 px | 6,295 px | **about 5,500 px** |
| Page height at 390 px | 7,884 px | **about 7,450 px** |
| Page weight | 382 KB | **360 KB** |

Checked in a real browser: 25 behaviour checks pass (hero, type scale, single
right edge, proof links and lightbox focus, modal focus, no overflow at 320 to
1920 px, no console errors), and screenshots were reviewed at phone, tablet, and
desktop sizes in both themes.

**What Phase 1 did not fix:**

- **The phone page is still about nine screens long.** Larger text offset most
  of what removing the filters and thumbnails saved. Getting to five screens
  needs content cuts: merge Activities into Awards, fold Languages into
  Contact, shorten or drop Research, and trim the skills lists.
- **Projects still have no images, links, or outcomes** (Phase 3), and on
  tablets the third card still sits alone in its row.
- **No accent colour, typeface change, or new navigation** (Phase 2).
- The overall design score has not been re-graded.

### Phase 2 — Visual system (2–3 days)

Gives the site an identity.

- Tokens: colour (neutral scale plus one accent), spacing, radius, type (§7)
- Inter and Noto Sans Devanagari
- Three components: tag, button, link
- Identity column: name, role, pitch, buttons, and icons in the sidebar; five
  nav items; icon-only theme and language controls
- Mobile top bar simplified; settings inside the menu
- One timeline pattern for Experience, Education, and Awards
- Closing contact block and footer; layout centred at 1200 px
- Motion reduced to one reveal; hover micro-interactions on cards and links

**Expected result:** about 60 → 75.

### Phase 3 — Project showcase (3–5 days; needs your content)

Makes the site persuasive.

- Screenshots or designed covers for all three projects
- One-line outcome and a "Live" or "Private codebase" badge on each
- Featured layout: the strongest project full-width, the other two side by side
- A proper case-study view (problem, role, decision, result, images), or no
  modal at all

**Expected result:** about 75 → 85.

### Phase 4 — Signature and polish (ongoing)

- Make the bilingual switch the distinctive detail
- Two or three short technical write-ups, linked from the page
- Check every breakpoint for orphans; tune dark mode separately
- Ask one designer for a 15-minute critique

---

## 7. Proposed design tokens

A starting point for Phase 2. All text colours below pass 4.5 : 1 on their
backgrounds.

```css
:root {
  /* Colour: neutral scale + one accent */
  --bg: #ffffff;
  --surface: #fafafa;        /* sidebar, tag fill */
  --border: #e5e5e5;
  --border-strong: #d4d4d4;  /* hover */
  --text: #0a0a0a;
  --text-2: #525252;         /* body */
  --text-3: #737373;         /* metadata */
  --accent: #4f46e5;         /* links, active nav, focus, primary button */
  --accent-soft: #eef2ff;

  /* Type */
  --font-sans: "Inter", "Noto Sans Devanagari", system-ui, sans-serif;
  --text-xs: 13px;
  --text-sm: 14px;
  --text-base: 16px;
  --text-lg: 18px;
  --text-xl: 22px;
  --text-2xl: 28px;
  --text-hero: clamp(36px, 5vw, 52px);
  --measure: 68ch;

  /* Space and shape */
  --space-1: 4px;  --space-2: 8px;  --space-3: 12px; --space-4: 16px;
  --space-6: 24px; --space-8: 32px; --space-12: 48px;
  --space-16: 64px; --space-24: 96px;
  --radius-sm: 6px;   /* tags */
  --radius-md: 10px;  /* buttons, inputs */
  --radius-lg: 16px;  /* cards, images */

  /* Motion */
  --ease: cubic-bezier(0.2, 0, 0, 1);
  --fast: 150ms;      /* hover */
  --reveal: 350ms;    /* entrance */
}

.dark {
  --bg: #0a0a0a;
  --surface: #141414;
  --border: #262626;
  --border-strong: #404040;
  --text: #ededed;
  --text-2: #a1a1a1;
  --text-3: #8a8a8a;
  --accent: #818cf8;
  --accent-soft: #1e1b4b;
}
```

The accent is a suggestion. Your earlier purple (`#8000ff`) also works as long
as it is the *only* accent and the theme colour, manifest, and share card
match it. In dark mode it needs a lighter tint for text.
