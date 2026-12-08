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
│   ├── layout.js             # Root layout: fonts, metadata, Header, Footer
│   ├── page.js               # Home page "/"
│   └── globals.css           # The only CSS entry file; imports /styles
│
├── components/
│   ├── ui/                   # Small reusable building blocks
│   │   ├── Button.jsx
│   │   ├── Container.jsx
│   │   ├── Heading.jsx
│   │   ├── Section.jsx
│   │   └── Text.jsx
│   ├── layout/               # Parts shown on every page
│   │   ├── Header.jsx
│   │   └── Footer.jsx
│   └── sections/             # Page sections, one folder per page
│       └── home/
│           └── HeroSection.jsx
│
├── lib/                      # Plain JavaScript helpers (no UI)
│   └── cn.js
│
├── styles/                   # All custom CSS, grouped by topic
│   ├── theme.css             # Colors and fonts (theme tokens)
│   ├── base.css              # Plain HTML element styles
│   ├── layout.css            # Container, section, header, footer
│   ├── typography.css        # Heading and text classes
│   └── buttons.css           # Button classes
│
├── public/
│   └── images/               # Images and logos
│
└── .claude/skills/           # AI assistant skills (Playwright browser testing)
```

### Where do I find...?

| I want to change...             | Open this file                                |
| ------------------------------- | --------------------------------------------- |
| Text on the home page hero      | `components/sections/home/HeroSection.jsx`    |
| Logo or header                  | `components/layout/Header.jsx`                |
| Footer                          | `components/layout/Footer.jsx`                |
| Site colors or font             | `styles/theme.css` (+ font in `app/layout.js`) |
| Heading / paragraph sizes       | `styles/typography.css`                       |
| Button look                     | `styles/buttons.css`                          |
| Page width or section spacing   | `styles/layout.css`                           |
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
  file, from small to big (`md`, then `lg`, then `xl`).
- Put every change for that screen size inside that one media query.
  Never write the same media query twice in a file.
- Inside a media query, only write the properties that change.
- Label each media query with a comment: `/* Tablet (md) */`.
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

  /* Tablet (md) */
  @media (min-width: 768px) {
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
- Do not hard-code colors (`#123456`, `bg-[#123456]`). Add a token in
  `styles/theme.css` and use it (`bg-primary`, `var(--color-primary)`).
- Custom classes live inside `@layer components`, so a Tailwind class
  always wins over them. `<Button className="h-14" />` overrides the height.

**Breakpoints** are the same in CSS and Tailwind:

| Name | Min width | Tailwind prefix |
| ---- | --------- | --------------- |
| sm   | 640px     | `sm:`           |
| md   | 768px     | `md:`           |
| lg   | 1024px    | `lg:`           |
| xl   | 1280px    | `xl:`           |

### 7. Clean code

- Keep code simple and easy to read. Prefer clear code over clever code.
- No unused code, files, imports or commented-out code.
- Short comments only where the "why" is not obvious. Each UI component starts
  with a small usage example.
- Use the `@/` import alias (`@/components/ui/Button`), not long `../../` paths.
- Run `npm run lint` and `npm run build` before pushing.

## How to add things

### A new section on the home page

1. Create `components/sections/home/ServicesSection.jsx`.
2. Build it with `Section`, `Heading`, `Text` and `Button`.
3. Add `<ServicesSection />` in `app/page.js`.

### A new page

1. Create `app/about/page.js` (the folder name becomes the URL: `/about`).
2. Create its sections in `components/sections/about/`.
3. Put the sections together in `app/about/page.js` and add its `metadata`.

### A new reusable style

1. Create a CSS file in `styles/` (for example `styles/cards.css`), or add to
   the file that matches the topic.
2. Write the classes inside `@layer components { ... }`.
3. Import the new file in `app/globals.css`.
