# Harborline Studio site

A small Next.js static-export site for Harborline, a portrait studio on the Pacific coast. Built with Next.js App Router, React, TypeScript, and PicoCSS, with CSS Grid for layout.

Four pages: Home, Services, Partners, Contact.

## Why this is shaped the way it is

The site is deliberately small. Rather than importing a UI library or layering utility classes, it leans on PicoCSS variables and semantic elements, with a narrow `site.css` that fills in only what Pico does not already handle. The goal is code that is easy to read a year from now, not code that looks impressive in a commit diff.

Layout rules:

- CSS Grid for every page-level layout. No float or flex hacks for alignment.
- Single shared set of tokens at the top of `site.css` (`--site-max`, `--rhythm`, `--surface-muted`). Spacing and widths use those tokens so the whole site moves together if one token changes.
- Responsive behavior is driven by `minmax()` auto-fit grids. There are only two explicit breakpoints in the stylesheet.

Component rules:

- Page components own their content. Shared pieces (`SiteHeader`, `SiteFooter`, `Hero`, `FeatureGrid`) are plain props-in, markup-out.
- No client components where a server component works. The site is a static export (`output: "export"`), so everything renders at build time.

## Running

```
pnpm install   # or npm install
pnpm dev       # http://localhost:3000
pnpm build     # static export to ./out
```

## Layout

```
app/
  layout.tsx             # shell + global styles
  page.tsx               # Home
  services/page.tsx      # Services
  partners/page.tsx      # Partners
  contact/page.tsx       # Contact
components/
  SiteHeader.tsx
  SiteFooter.tsx
  Hero.tsx
  FeatureGrid.tsx
styles/
  site.css               # site-specific rules layered over Pico
```

## Accessibility notes

- Landmark roles come from `header`, `main`, `nav`, `footer`.
- Each section uses `aria-labelledby` tying it to a visible heading.
- Form controls are labelled via wrapping `label`, which is the pattern Pico expects.
- Colour relies on Pico defaults, which meet WCAG AA for body text.
