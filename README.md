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
│   └── globals.css           # The only CSS entry file; imports /styles
│
├── components/
│   ├── animations/           # Reusable animation wrappers (GSAP, client only)
│   │   ├── SmoothScroll.jsx      # Smooth scrolling for the whole page
│   │   ├── StackDeck.jsx         # Stacks the home panels like a deck while scrolling
│   │   ├── ParticleHeading.jsx   # Heading that is built from particles
│   │   └── BuildOnScroll.jsx     # Builds a block: borders -> layout -> text
│   ├── ui/                   # Small reusable building blocks
│   │   ├── Button.jsx, Container.jsx, Heading.jsx, Section.jsx, Text.jsx
│   │   ├── Panel.jsx, SectionHeader.jsx
│   │   ├── BentoTile.jsx, ServiceCard.jsx, Stat.jsx, LogoChip.jsx
│   │   ├── Tabs.jsx, TabPanel.jsx, AccordionItem.jsx
│   │   ├── HorizontalTrack.jsx, Marquee.jsx
│   │   └── StepFlow.jsx, StepItem.jsx
│   ├── layout/               # Parts shown on every page
│   │   ├── Header.jsx, NavDropdown.jsx, NavMenuLink.jsx, MobileMenu.jsx
│   │   └── Footer.jsx
│   └── sections/             # Page sections, one folder per page
│       └── home/
│           ├── HeroSection.jsx, SoftwareSection.jsx, ResultsSection.jsx
│           ├── ServicesSection.jsx, HowWeWorkSection.jsx, MoreResultsSection.jsx
│           ├── TeamSection.jsx, AuditSection.jsx, FaqSection.jsx
│           ├── results/          # Parts of ResultsSection (tabs, timeline, report)
│           ├── more-results/     # Parts of MoreResultsSection
│           └── team/             # Parts of TeamSection
│
├── lib/                      # Plain JavaScript helpers (no UI)
│   ├── cn.js                 # Joins class names
│   └── gsap.js               # GSAP + plugins, registered once
│
├── styles/                   # All custom CSS, grouped by topic
│   ├── theme.css             # Fonts, colors, radius, shadows, paper texture
│   ├── base.css              # Plain HTML element styles
│   ├── typography.css        # Heading and text classes
│   ├── buttons.css           # Button classes
│   ├── layout.css            # Container, section, header, hero, footer
│   ├── panels.css            # Panels, the stacking deck, section header
│   ├── hero.css, results.css, services.css, process.css, people.css, audit.css
│   ├── navigation.css        # Top bar, menus, mobile menu
│   ├── cards.css             # Bento, payment cards, stats, report, team...
│   ├── tabs.css, track.css, accordion.css
│   ├── timeline.css          # Case study timeline and step flow
│   └── animations.css        # Particle heading, build steps, intro, marquee
│
├── public/
│   └── images/               # Logos, software/ logos, team/ photos
│
└── .claude/skills/           # AI assistant skills (Playwright browser testing)
```

### Where do I find...?

| I want to change...             | Open this file                                |
| ------------------------------- | --------------------------------------------- |
| Text in a home page section     | `components/sections/home/<Name>Section.jsx`  |
| Order of the home sections      | `app/page.js`                                 |
| Title block of a section        | the `<SectionHeader />` props in that section |
| Case study timeline (months)    | `components/sections/home/results/CaseStudyPanel.jsx` |
| Weekly report rows              | `components/sections/home/results/WeeklyReportPanel.jsx` |
| Logo, header links or menus     | `components/layout/Header.jsx`, `MobileMenu.jsx` |
| Footer                          | `components/layout/Footer.jsx`                |
| Brand colors or color roles     | `styles/theme.css`                            |
| Fonts                           | `app/layout.js` (loading) + `styles/theme.css` |
| Radius, shadows, texture        | `styles/theme.css`                            |
| Heading / paragraph sizes       | `styles/typography.css`                       |
| Button look                     | `styles/buttons.css`                          |
| Page width or section spacing   | `styles/layout.css`                           |
| Animation speed or behavior     | `components/animations/` + `styles/animations.css` |
| Page title for Google (SEO)     | `metadata` in `app/layout.js` or the page file |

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

| Font             | Tailwind     | Used for                             |
| ---------------- | ------------ | ------------------------------------ |
| Montserrat       | `font-sans`  | All text (default)                   |
| Instrument Serif | `font-serif` | Italic highlighted words in headings |
| System monospace | `font-mono`  | Claim IDs, CPT codes, month labels   |

**Text classes** (`styles/typography.css`):

| Class             | Use                                   | Component                            |
| ----------------- | ------------------------------------- | ------------------------------------ |
| `.heading-1`      | Page title (36 / 48 / 60px)           | `<Heading level={1}>`                |
| `.heading-2`      | Section title (30 / 36 / 48px)        | `<Heading level={2}>`                |
| `.heading-3`      | Title inside text pages (24 / 30px)   | `<Heading level={3}>`                |
| `.heading-4`      | Small block title (20 / 24px)         | `<Heading level={4}>`                |
| `.heading-5`      | Card or question title (16px)         | `<Heading level={5}>`                |
| `.heading-accent` | Italic serif words inside a heading   | `<span className="heading-accent">`  |
| `.eyebrow`        | Small uppercase label above a heading | -                                    |
| `.lead-text`      | Intro paragraph                       | `<Text size="lg">`                   |
| `.body-text`      | Normal paragraph                      | `<Text>`                             |
| `.small-text`     | Card text, hints                      | `<Text size="sm">`                   |

**Buttons** (`styles/buttons.css`, `<Button variant="..." size="...">`):

| Variant   | Look                 | Use on            |
| --------- | -------------------- | ----------------- |
| `primary` | Navy                 | Light backgrounds |
| `accent`  | Lime                 | Light or dark     |
| `outline` | Thin border, no fill | Light backgrounds |
| `inverse` | See-through white    | Dark backgrounds  |

Sizes: `md` (default, 52px high) and `sm` (40px high).

**Page width** (`<Container size="...">`): `default` is 1280px, `narrow` is
960px for text pages.

**Radius**: `rounded-xl` (18px), `rounded-2xl` (22px, cards), `rounded-3xl`
(26px, big boxes), `rounded-full` (buttons, badges).

**Shadows**: Tailwind's `shadow-sm` ... `shadow-2xl`, plus the brand
`shadow-elegant` (soft navy).

**Background**: solid role colors with a light paper texture
(`--texture-paper`, set once on `.site-main`). No decorative gradients,
glows or grid lines. Figures use Montserrat bold with
`font-variant-numeric: tabular-nums`.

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
animations in React: tabs, accordion, card tilt, mobile menu).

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
- Each card builds on its own when it scrolls into view.

**How a section is built on screen** (`<BuildOnScroll>` + `data-build`):

| `data-build` | What happens                                         |
| ------------ | ---------------------------------------------------- |
| `frame`      | A thin lime line draws while the card fades in       |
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

## How to add things

### A new section on the home page

1. Create `components/sections/home/PricingSection.jsx`.
2. Make a `<Panel>` its root, start it with `<SectionHeader />` and wrap the
   content in `<BuildOnScroll>`
   (see rule 10). Use `Text`, `Button` and the cards from `components/ui/`.
3. Add `<PricingSection />` in `app/page.js`.

### A new page

1. Create `app/about/page.js` (the folder name becomes the URL: `/about`).
2. Create its sections in `components/sections/about/`.
3. Put the sections together in `app/about/page.js` and add its `metadata`.

### A new reusable style

1. Create a CSS file in `styles/` (for example `styles/cards.css`), or add to
   the file that matches the topic.
2. Write the classes inside `@layer components { ... }`.
3. Import the new file in `app/globals.css`.
