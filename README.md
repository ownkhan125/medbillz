# Medbillz

Marketing website for Medbillz, a medical billing service.

Built with **Next.js (App Router)**, **JavaScript** and **Tailwind CSS v4**.

## Getting started

```bash
npm install
npm run dev     # start dev server at http://localhost:3000
npm run build   # production build
npm run lint    # check code
```

## Folder structure

```
medbillz/
├── app/                      # Routes only (pages and layouts)
│   ├── layout.js             # Root layout: fonts, Header, smooth scroll, Footer
│   ├── page.js               # Home page "/" (puts the home sections together)
│   ├── about/page.js         # About Us "/about"
│   ├── how-we-work/page.js   # How We Work "/how-we-work"
│   ├── weekly-reporting/page.js  # Weekly Reporting "/weekly-reporting"
│   ├── free-billing-audit/page.js  # Free Billing Audit (audit request form)
│   ├── get-started/page.js   # Get Started (practice details form)
│   ├── contact/page.js       # Contact (message form + booking popup)
│   ├── faq/page.js           # FAQ "/faq"
│   ├── services/page.js      # All services "/services"
│   ├── services/<service>/page.js  # One page per service (medical-billing-management, ...)
│   ├── specialties/page.js   # Specialties "/specialties"
│   ├── resources/page.js     # Resources & guides "/resources"
│   ├── case-study/page.js    # Multi-specialty group case study "/case-study"
│   ├── privacy-hipaa/page.js, privacy-policy/page.js   # Privacy pages
│   ├── thank-you/page.js     # Thank you "/thank-you"
│   ├── api/forms/[form]/route.js  # Receives a form and sends it to its webhook
│   └── globals.css           # The only CSS entry file; imports /styles
│
├── components/
│   ├── animations/           # Reusable animation wrappers (GSAP, client only)
│   │   ├── SmoothScroll.jsx      # Smooth scrolling for the whole page (ScrollSmoother)
│   │   ├── StackDeck.jsx         # Stacks the home panels like a deck while scrolling
│   │   ├── ParticleHeading.jsx   # Heading that is built from particles
│   │   ├── GlitchText.jsx        # Words that glitch once after loading (hero)
│   │   └── BuildOnScroll.jsx     # Builds a block: borders -> layout -> text
│   ├── ui/                   # Small reusable building blocks
│   │   ├── Button.jsx, Container.jsx, Text.jsx
│   │   ├── Panel.jsx             # Root of every section (one card of the deck)
│   │   ├── PageHero.jsx          # First panel of an inner page (same look as the home hero)
│   │   ├── HoneycombGlow.jsx     # Hexagon lines of a hero glow softly
│   │   ├── SectionHeader.jsx     # Eyebrow + particle title + intro text
│   │   ├── BentoTile.jsx, ServiceTile.jsx, Stat.jsx, LogoChip.jsx
│   │   ├── AccordionItem.jsx, HorizontalTrack.jsx, Marquee.jsx
│   │   ├── TiltCard.jsx, GlassBlobs.jsx   # Glass cards and the shapes behind them
│   │   ├── StepFlow.jsx, StepItem.jsx   # Split screen with a step line
│   │   ├── FaqSplit.jsx          # FAQ split screen (pinned heading)
│   │   ├── AuditChecklist.jsx, AuditCheck.jsx   # Navy check board (ticks on scroll)
│   │   ├── FeatureCard.jsx       # Glass card with icon, title and text
│   │   ├── TopicCard.jsx         # Small glass card: label, title, short text
│   │   ├── PointCard.jsx, PointItem.jsx, CalloutCard.jsx   # List card, navy highlight card
│   │   ├── InfoTable.jsx, InfoRow.jsx   # Table on a glass card (stacked on phones)
│   │   ├── FaqPanel.jsx, ChecklistPanel.jsx, StatementPanel.jsx   # Ready-made panels
│   │   ├── ServiceMosaic.jsx     # Service tiles fly in on scroll
│   │   ├── YouTubeVideo.jsx      # Video that loads only when clicked
│   │   ├── FormField.jsx, FormSuccess.jsx   # Form field, message after sending
│   │   ├── HoneypotField.jsx     # Hidden trap field against spam bots (in every form)
│   │   └── BookingButton.jsx, BookingDialog.jsx   # Book a call popup (GoHighLevel calendar)
│   ├── layout/               # Parts shown on every page
│   │   ├── Header.jsx, NavDropdown.jsx, NavMenuLink.jsx, MobileMenu.jsx
│   │   ├── HeaderFrame.jsx       # <header>: clear over the dark hero (list of paths)
│   │   ├── HeaderGlass.jsx       # Clear header over the hero, glass after scrolling
│   │   ├── Toasts.jsx            # Short messages after a form action (sonner)
│   │   └── Footer.jsx
│   └── sections/             # Page sections, one folder per page
│       ├── about/                # AboutHero, MissionVision, WhatSetsUsApart, Commitment
│       ├── how-we-work/          # Hero, OnboardingProcess, OnboardingChecklist, Expectations, Faq
│       ├── weekly-reporting/     # Hero, ReportContents, WhyWeekly
│       ├── free-billing-audit/   # Hero, WhatWeCheck, WhatYouGet, AuditRequest (+ form)
│       ├── get-started/          # Hero, PracticeDetails (+ form)
│       ├── contact/              # Hero (+ ContactForm)
│       ├── faq/, specialties/, resources/, case-study/
│       ├── privacy-hipaa/, privacy-policy/, thank-you/
│       ├── services/             # The /services page, plus one folder per service page
│       └── home/
│           ├── HeroSection.jsx, ResultsSection.jsx, ServicesSection.jsx
│           ├── HowWeWorkSection.jsx, MoreResultsSection.jsx, TeamSection.jsx
│           ├── AuditSection.jsx, FaqSection.jsx
│           ├── results/          # Chapters, case study timeline, weekly report, analytics
│           ├── more-results/     # CaseStudyCard
│           └── team/             # TeamStage (pinned photo), TeamMember
│
├── lib/                      # Plain JavaScript helpers (no UI)
│   ├── cn.js                 # Joins class names
│   ├── getChapterTop.js      # Pin offset below the results chapter index
│   ├── submitForm.js         # Sends a form to the site's form route (api/forms)
│   ├── formWebhooks.js       # Webhook address of each form (from .env)
│   ├── formFields.js         # Fields each form may send, their limits, the check
│   ├── rateLimit.js          # Counts requests per visitor (form route)
│   ├── settings.js           # Form submit limits, read from .env
│   ├── gsap.js               # GSAP + plugins, getHeaderHeight(), registered once
│   └── whenIdle.js           # Runs slow preparation work when the browser is idle
│
├── styles/                   # All custom CSS, grouped by topic
│   ├── theme.css             # Fonts, colors, radius, shadows, paper texture
│   ├── base.css              # Plain HTML element styles
│   ├── typography.css        # Heading and text classes
│   ├── buttons.css           # Button classes
│   ├── layout.css            # Container, header, footer
│   ├── panels.css            # Panels, the stacking deck, section header
│   ├── navigation.css        # Top bar, menus, mobile menu
│   ├── hero.css              # Hero panel (mesh + honeycomb), bento mosaic, logo band
│   ├── results.css           # Chapters, case study timeline, weekly report, analytics
│   ├── services.css          # Services bento mosaic
│   ├── process.css           # How we work split screen and step line
│   ├── track.css             # Horizontal track and case study cards (more results)
│   ├── people.css            # Team stage
│   ├── audit.css             # Audit panel and the FAQ split screen
│   ├── pages.css             # Inner pages: page hero, photo, video, cards, tables, forms layout, case study
│   ├── forms.css             # Form fields, booking popup, toasts
│   ├── accordion.css         # FAQ accordion
│   ├── glass.css             # .glass utility, tilt cards, glass buttons/header
│   └── animations.css        # Particle heading, build steps, marquee
│
├── public/
│   └── images/               # Logos, favicon, software/ logos, team/ photos, about/, weekly-reporting/
│
└── .claude/skills/           # AI assistant skills (Playwright browser testing)
```

### Where do I find...?

| I want to change...             | Open this file                                |
| ------------------------------- | --------------------------------------------- |
| Text in a home page section     | `components/sections/home/<Name>Section.jsx`  |
| Order of the home sections      | `app/page.js`                                 |
| Text on an inner page           | `components/sections/<page>/<Name>Section.jsx` |
| Header clear over a page hero   | `CLEAR_HEADER_PATHS` in `components/layout/HeaderFrame.jsx` |
| Title block of a section        | the `<SectionHeader />` props in that section |
| Case study timeline (months)    | `components/sections/home/results/CaseStudyPanel.jsx` |
| Results chapter index           | `components/sections/home/ResultsSection.jsx` (`chapters` prop) |
| Weekly report rows              | `components/sections/home/results/WeeklyReportPanel.jsx` |
| Logo, header links or menus     | `components/layout/Header.jsx`, `MobileMenu.jsx` |
| Footer                          | `components/layout/Footer.jsx`                |
| Brand colors or color roles     | `styles/theme.css`                            |
| Fonts                           | `app/layout.js` (loading) + `styles/theme.css` |
| Radius, shadows, texture        | `styles/theme.css`                            |
| Heading / paragraph sizes       | `styles/typography.css`                       |
| Button look                     | `styles/buttons.css`                          |
| Page width                      | `styles/layout.css`                           |
| Panel spacing, tones, deck      | `styles/panels.css`                           |
| Look of one home section        | its file in `styles/` (hero, results, services...) |
| Animation speed or behavior     | `components/animations/` + `styles/animations.css` |
| Stacking (scale, shade, pins)   | `components/animations/StackDeck.jsx`         |
| Where a form is sent (webhook)  | `.env` + `lib/formWebhooks.js`               |
| A new field in a form           | the form + its name in `lib/formFields.js`   |
| Security headers, allowed outside services | `next.config.mjs`              |
| Form submit limits              | `.env` (see "Settings" below)                 |
| Booking calendar (popup)        | `BOOKING_WIDGET` in `components/ui/BookingDialog.jsx` |
| Page title for Google (SEO)     | `metadata` in `app/layout.js` or the page file |
| Favicon (browser tab icon)      | `public/images/favicon.png`, `apple-touch-icon.png` (linked in `app/layout.js`) |

## Project rules

Every developer (and AI assistant) working on this project follows these rules.

### 1. Language

- Everything inside the project is written in **English**: code, file names,
  comments, commit messages and UI text.

### 2. Folders and files

- `app/` is for **routes only**. A page file (`page.js`) just puts sections
  together; it holds no big UI code.
- Reusable building blocks go in `components/ui/`.
- Parts shown on every page go in `components/layout/`.
- Page sections go in `components/sections/<page-name>/`.
  Example: the About page sections go in `components/sections/about/`.
- Helpers without UI go in `lib/`.
- All custom CSS goes in `styles/`. Never import a CSS file inside a component;
  add new CSS files to `app/globals.css` instead.
- Images go in `public/images/`.

### 3. Naming

| Thing                 | Style                    | Example                 |
| --------------------- | ------------------------ | ----------------------- |
| Component file        | PascalCase + `.jsx`      | `PricingSection.jsx`    |
| Next.js special file  | lowercase + `.js`        | `page.js`, `layout.js`  |
| Folder                | lowercase, kebab-case    | `sections/how-it-works` |
| Helper file           | camelCase + `.js`        | `formatDate.js`         |
| CSS file              | lowercase, by topic      | `cards.css`             |
| CSS class             | kebab-case               | `.heading-1`, `.btn-primary` |
| Image file            | lowercase, kebab-case    | `medbillz-logo.png`     |
| Section component     | ends with `Section`      | `HeroSection.jsx`       |

- Names describe the work: `PricingSection`, not `Block2` or `NewComp`.
- One component per file. The file name matches the component name.
- Use `export default function ComponentName()`.

### 4. Static text

- Write static text (headings, paragraphs, button labels) **directly in the JSX
  of the file where it shows on the screen**.
- Do **not** move static text into JSON files, data arrays or constants in other
  files. Whoever wants to change a sentence should find it in the component that
  shows it.

### 5. Components

- If the same UI is needed twice, make it a component in `components/ui/`
  instead of copying code.
- Control the look with simple props such as `variant`, `size` or `level`.
  Keep the list of props short and clear.
- Every component accepts `className` so small spacing can be added from
  outside: `<Button className="mt-4" />`.
- Use the `cn()` helper from `lib/cn.js` to join class names.
- Components are Server Components by default. Add `"use client"` at the top
  only when the component needs state, effects or browser events.

### 6. Styling: CSS vs Tailwind

We use **both**, each for its own job:

**Custom CSS (in `styles/`)** for anything that repeats or has many rules:

- Colors and fonts (theme tokens in `styles/theme.css`).
- Text styles and their responsive sizes (`.heading-1`, `.lead-text`).
- Component looks (`.btn`, `.btn-primary`, `.site-container`, `.section`).
- Responsive changes for these classes are written in CSS with media queries.

**Media query rules (every CSS file):**

- Write **mobile styles first**, at the top of the file.
- Each screen size gets **one** media query per file, at the **bottom** of the
  file, from small to big (`sm`, then `md`, then `lg`, then `xl`).
- Put every change for that screen size inside that one media query.
  Never write the same media query twice in a file.
- Inside a media query, only write the properties that change.
- Label each media query with a comment: `/* Tablet (sm) */`.
- Do not nest CSS. Write states as their own selector right after the class:
  `.btn-primary:hover { ... }`.

```css
@layer components {
  .heading-1 {
    font-size: 1.875rem;
    font-weight: 600;
  }

  .lead-text {
    font-size: 1.125rem;
  }

  /* Tablet (sm) */
  @media (min-width: 640px) {
    .heading-1 {
      font-size: 2.25rem;
    }

    .lead-text {
      font-size: 1.25rem;
    }
  }

  /* Desktop (lg) */
  @media (min-width: 1024px) {
    .heading-1 {
      font-size: 3rem;
    }
  }
}
```

**Tailwind (in `className`)** for small, one-off things:

- Layout: `flex`, `grid`, `items-center`, `gap-6`.
- Small spacing: `mt-4`, `py-6`, `px-2`.
- Changes when the screen size changes: `flex-col md:flex-row`,
  `text-center sm:text-left`, `w-full sm:w-auto`.

**Rules of thumb:**

- If you write the same group of Tailwind classes in two places, turn it into
  a CSS class or a component.
- If a `className` gets longer than about 8 classes, move the look into CSS.
- Do not hard-code colors (`#123456`, `bg-[#123456]`). Use the color roles
  from `styles/theme.css` (see "Colors" below).
- Custom classes live inside `@layer components`, so a Tailwind class
  always wins over them. `<Button className="h-14" />` overrides the height.

**Breakpoints** are the same in CSS and Tailwind:

| Name | Min width | Tailwind prefix |
| ---- | --------- | --------------- |
| sm   | 640px     | `sm:`           |
| md   | 768px     | `md:`           |
| lg   | 1024px    | `lg:`           |
| xl   | 1280px    | `xl:`           |

### 7. Colors

All colors live in `styles/theme.css`, in two levels:

1. **Palette**: the raw brand colors, each in steps from `50` (lightest)
   to `950` (darkest): `navy` (logo text), `lime` (logo cross) and `neutral`
   (text, borders, light backgrounds).
2. **Roles**: what a color is for. Each role points to a palette color.

| Role                                 | Used for                                  |
| ------------------------------------ | ----------------------------------------- |
| `background`                         | Page background (light cool gray)         |
| `surface`, `surface-muted`           | White cards and sections, muted fills     |
| `border`, `border-subtle`            | Input borders, card borders and dividers  |
| `heading`, `foreground`, `muted`     | Heading text, body text, secondary text   |
| `primary` (+ `-hover`, `-foreground`) | Main buttons, links, dark brand areas    |
| `accent` (+ `-hover`, `-foreground`, `-soft`) | Highlight buttons, icons, badges |
| `inverse` (+ `-foreground`, `-muted`, `-border`) | Dark sections such as the footer |
| `ring`                               | Keyboard focus outline                    |
| `danger` (+ `-foreground`)           | Error messages                            |

Rules:

- Components and CSS classes use **roles only**:
  `bg-primary`, `text-muted`, `var(--color-border)`.
- Use palette colors (`bg-navy-100`) only when no role fits, and only for
  small, one-off details.
- Text on a role color uses its `-foreground` partner:
  `bg-accent text-accent-foreground`.
- Tailwind's default colors (`red-500`, `blue-600`, ...) are turned off.
  If a new color is needed, add it to `styles/theme.css` first.

**To change the brand colors**, edit only the palette values in
`styles/theme.css`. Every role, component and page updates by itself.

### 8. Theme: fonts, text, buttons and shapes

All values are taken from the live website (medbillz.org).

**Fonts** (loaded in `app/layout.js`, connected in `styles/theme.css`):

| Font             | Tailwind       | Used for                                          |
| ---------------- | -------------- | ------------------------------------------------- |
| Space Grotesk    | `font-sans`    | All text (default)                                |
| Bebas Neue       | `font-display` | Headings (`.heading-1` to `.heading-4`), big titles |
| System monospace | `font-mono`    | Claim IDs, CPT codes, month labels                |

**Text classes** (`styles/typography.css`):

| Class             | Use                                   | Component                            |
| ----------------- | ------------------------------------- | ------------------------------------ |
| `.heading-1`      | Page title (46 / 60 / 76px)           | `<ParticleHeading level={1}>`        |
| `.heading-2`      | Section title (38 / 46 / 60px)        | `<SectionHeader title=...>`          |
| `.heading-3`      | Title inside text pages (30 / 38px)   | `<h3 className="heading-3">`         |
| `.heading-4`      | Small block title (26 / 30px)         | `<h3 className="heading-4">`         |
| `.heading-5`      | Card or question title (16px)         | `<h3 className="heading-5">`         |
| `.heading-accent` | Softer words at the end of a heading  | `<span className="heading-accent">`  |
| `.eyebrow`        | Small uppercase label above a heading | -                                    |
| `.lead-text`      | Intro paragraph                       | `<Text size="lg">`                   |
| `.body-text`      | Normal paragraph                      | `<Text>`                             |
| `.small-text`     | Card text, hints                      | `<Text size="sm">`                   |

**Buttons** (`styles/buttons.css`, `<Button variant="..." size="...">`):

| Variant   | Look                 | Use on            |
| --------- | -------------------- | ----------------- |
| `primary` | Navy gradient        | Light backgrounds |
| `accent`  | Lime gradient        | Light or dark     |
| `outline` | Frosted white glass  | Light backgrounds |
| `inverse` | Frosted dark glass   | Dark backgrounds  |

Sizes: `md` (default, 52px high) and `sm` (40px high). Every button is a
glass slab with 12px corners: a soft brand gradient, a light top edge and a
top highlight. It lifts 2px on hover and presses down on click.

**Page width** (`<Container size="...">`): `default` is 1600px, `narrow` is
960px for text pages.

**Radius**: `rounded-xl` (18px), `rounded-2xl` (22px, cards), `rounded-3xl`
(26px, big boxes), `rounded-full` (badges). Buttons use 12px.

**Shadows**: Tailwind's `shadow-sm` ... `shadow-2xl`, plus the brand
`shadow-elegant` (soft navy).

**Background**: solid role colors with a texture on top, both small PNG
tiles in `styles/theme.css`:

- `--texture-paper`: light paper grain, set once on `.site-main` (light panels).
- `--texture-grain`: fine noise grain on navy or dark backgrounds (dark
  panels, hero, footer, top bar, navy buttons). Add it with
  `background-image: var(--texture-grain)`. Never on glass cards.

The hero is the only panel with a pattern: a navy mesh gradient in the theme
colors (navy and lime) with a honeycomb pattern (`styles/hero.css`). The
honeycomb lines glow softly in lime, one area after another
(`<HoneycombGlow />`: only opacity changes, paused off screen). The hero has
square top corners and starts behind the header: on the home page the header
is clear (white logo, light links) until the page is scrolled, then it turns
into glass (`<HeaderGlass />`, styles in `styles/layout.css` and `glass.css`).
Other gradients only on buttons and the soft blobs behind glass; no glows or
grid lines. Figures use Space Grotesk bold with
`font-variant-numeric: tabular-nums`.

**Glass** (`styles/glass.css`): the `.glass` class (white 80%, blur, light
edge, top highlight; dark glass on dark panels by itself) is used on every
card (bento cells, logo chips, service cards, case study cards and stats,
analytics cards, the audit board) and on the header after scrolling. Not on
the weekly report rows, FAQ, long text or the footer. Cards that move with the
mouse use `<TiltCard>`; mark the heading with `data-tilt-lift`. Put
`<GlassBlobs />` first in a panel that has glass cards (not in the hero:
its mesh gradient does that job).
The hero cards are clear 3D glass: no color of their own, they blur the mesh
behind them (the only cards with `backdrop-filter`, set in `styles/hero.css`).

**Performance** (ScrollSmoother redraws the page on every scroll frame, so
everything on screen must be cheap to draw; the site must run on slow
laptops too):

- No `filter: blur()`, `backdrop-filter` or SVG filters on cards or big
  areas. Use a see-through fill, a radial gradient or a PNG instead. Only the
  header, see-through buttons and the few hero cards blur.
- No `:has()` selectors: the browser then restyles the whole page on
  every change (text split, pins). Use a class instead (see `HeaderFrame`).
- No permanent 3D: `transform-style: preserve-3d` or a resting
  `perspective()` on many cards makes the GPU redraw each one every frame.
  `<TiltCard>` is flat until the mouse is on it.
- Scrubbed animations change as few elements as possible: set a CSS
  variable on the element that uses it, not on a big parent, and only write
  text when it changes.
- Endless animations (marquee, hero glow) pause when they are off screen; the
  hero glow also pauses while the page is scrolled, so the glass cards above
  it do not redraw on every scroll frame, and the marquee pauses while the page
  is scrolling (its fade mask made every logo redraw on each scroll frame).

### 9. Clean code

- Keep code simple and easy to read. Prefer clear code over clever code.
- No unused code, files, imports or commented-out code.
- Short comments only where the "why" is not obvious. Each UI component starts
  with a small usage example.
- Use the `@/` import alias (`@/components/ui/Button`), not long `../../` paths.
- Run `npm run lint` and `npm run build` before pushing.

### 10. Animations

We use **GSAP** (scroll and timeline animations, with the ScrollTrigger,
ScrollSmoother and SplitText plugins) and **Motion** (small UI
animations in React: accordion, mobile menu).

- Import GSAP only from `@/lib/gsap`, never from `gsap` directly. The plugins
  are registered there once.
- Animation wrappers live in `components/animations/`. A section never writes
  its own GSAP code when a wrapper can do the job.
- Use `useGSAP()` (not `useEffect`) for GSAP code, so everything is cleaned up.
- Every animation runs inside `gsap.matchMedia()` with `MOTION_OK`, so
  visitors who turn motion off get the finished page.
- The "before" look of an animation (hidden, moved down) is written in CSS,
  inside `@media (prefers-reduced-motion: no-preference)`, never in JSX.
- The header is fixed and stays outside `<SmoothScroll>`. Pins start below it:
  use `getHeaderHeight()` from `@/lib/gsap`.
- ScrollSmoother moves the page with transforms, so CSS `position: sticky`
  does not work. Anything that must stay on screen is a ScrollTrigger pin.
  While pinned it gets `.is-pinned` (its own GPU layer) by itself, from the
  ScrollTrigger defaults in `lib/gsap.js`; do not give a pin its own
  `onToggle` unless it adds a layer the same way (see `StackDeck`).
- `<BuildOnScroll>` and `<ParticleHeading>` prepare their slow parts (text
  split, timeline, dots) one at a time when the browser is idle, after the
  hero has loaded (`lib/whenIdle.js`), so reloading and scrolling only play them.
- Each card builds on its own when it scrolls into view.
- Scroll first: content is shown by scrolling, not by clicks (no tabs, no
  sliders).

**Timing: start early, finish fast.** Visitors on a laptop scroll fast, so
text must never be half built in the upper part of the screen:

- Reveals start when an element enters the screen (`"top 95%"` or
  `"top bottom"`), each step takes 0.4-0.5s and staggers are 0.05s or less.
- `<BuildOnScroll>` jumps a part to its finished look when its top passes
  `"top 70%"`, so a fast scroller never sees half-built text.
- Scrubbed effects use `scrub: true` (no extra lag) and end by `"top 60%"`.

**The stacking deck** (`components/animations/StackDeck.jsx`):

- `app/page.js` renders the home sections inside `<StackDeck>`. Every
  section's root is a `<Panel tone="light | surface | dark | accent">`.
- On desktop (lg) with motion on, each panel pins when it is fully scrolled
  through; the next panel slides over it while it scales to 0.94 and gets a
  little darker. Below lg and with reduced motion the panels simply follow
  each other with an overlap.
- Pins inside a panel (timeline, split screens, horizontal track, team) are
  made in `useGSAP` inside `gsap.matchMedia()`. The deck waits until they
  have ended before the panel stacks, so nothing has to be set up for it.
- Do not style panels with `.panel + .panel` or `:first-child` (pinned panels
  are wrapped in a pin spacer) and do not restyle `.panel-shade` (the dark
  layer for stacking).

**How a section is built on screen** (`<BuildOnScroll>` + `data-build`):

| `data-build` | What happens                                         |
| ------------ | ---------------------------------------------------- |
| `frame`      | A thin lime line draws while the card fades in (use `fill` or `text` on the lime panel) |
| `fill`       | Small parts (icons, buttons, rows) slide in          |
| `text`       | Text is revealed line by line from behind a mask     |
| `pop`        | Numbers pop up at the end                            |

An element with `data-build` must be inside a `<BuildOnScroll>`, otherwise
it stays hidden.

**A home section (one panel of the deck):**

```jsx
<Panel id="services" tone="light">
  <Container>
    <SectionHeader eyebrow="Services" title={<>One team...</>} text="..." />
  </Container>
  <Container className="mt-12 lg:mt-16">
    <BuildOnScroll>...</BuildOnScroll>
  </Container>
</Panel>
```

### 11. Security

- Forms are sent to the site's own route (`app/api/forms/[form]/route.js`),
  never straight to the CRM, so webhook addresses stay on the server. The
  route checks the origin, a rate limit per visitor and for the whole site,
  type and size, and only passes on the fields listed in
  `lib/formFields.js`. Every form has a `<HoneypotField />`.
- `next.config.mjs` sends security headers on every page, including a
  Content Security Policy. A new outside service (script, iframe, API) must
  be added there, or the browser blocks it.
- Secrets live only in `.env` (never committed). Only server code reads them;
  never put a secret in a `NEXT_PUBLIC_` variable.

## Settings (.env)

Secrets and the form submit limits live in `.env` (on the host: its
environment variables). `lib/settings.js` reads the limits; an empty or
wrong value falls back to the default. Restart the site after a change.

| Variable | Default | What it does |
| -------- | ------- | ------------ |
| `CONTACT_FORM_WEBHOOK`, `AUDIT_FORM_WEBHOOK`, `GETSTARTED_FORM_WEBHOOK` | - | Where each form is sent (secret) |
| `FORM_LIMIT_PER_VISITOR` | 5 | Forms one visitor (IP) may send in the time window |
| `FORM_LIMIT_PER_SITE` | 20 | Forms the whole site passes on in the time window |
| `FORM_LIMIT_WINDOW_MINUTES` | 10 | Length of the time window, in minutes |

## How to add things

### A new section on the home page

1. Create `components/sections/home/PricingSection.jsx`.
2. Make a `<Panel>` its root, start it with `<SectionHeader />` and wrap the
   content in `<BuildOnScroll>`
   (see rule 10). Use `Text`, `Button` and the cards from `components/ui/`.
3. Add `<PricingSection />` in `app/page.js`.

### A new page

1. Create `app/about/page.js` (the folder name becomes the URL: `/about`).
2. Create its sections in `components/sections/about/`. The first one is a
   `<PageHero>` (end the title with `<GlitchText className="heading-accent">`),
   every other one a `<Panel>` like on the home page.
3. Put the sections together in `app/about/page.js` inside `<StackDeck>`
   with `<HeaderGlass />`, and add its `metadata`.
4. Add the path to `CLEAR_HEADER_PATHS` in `components/layout/HeaderFrame.jsx`.

### A new reusable style

1. Create a CSS file in `styles/` (for example `styles/cards.css`), or add to
   the file that matches the topic.
2. Write the classes inside `@layer components { ... }`.
3. Import the new file in `app/globals.css`.
