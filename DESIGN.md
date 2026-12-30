---
name: chinwalprasad.com
description: Personal developer site with dark and light schemes, a dusk landscape at night, a daylight landscape by day, Figtree, and rose links.
colors:
  bg: "#070b14"
  ink: "#f4f1ea"
  body: "#d5dbe8"
  muted: "#b7c0d1"
  line: "#243049"
  name: "#9db4ff"
  accent: "#ff5d9a"
  accent-hover: "#ff8ab6"
  code-bg: "#10182a"
  sky-top: "#0a1430"
  sky-mid: "#16305c"
  sky-bottom: "#1d3d72"
  moon: "#f4e7c8"
  hill-far: "#2a4a86"
  hill-mid: "#1b3564"
  hill-near: "#10203f"
  hill-close: "#0b1528"
  light-bg: "#eef3f8"
  light-ink: "#142033"
  light-body: "#2a3a4e"
  light-muted: "#4d5d72"
  light-line: "#c9d5e3"
  light-name: "#1a2f86"
  light-accent: "#7a0e39"
  light-accent-hover: "#5c0b2b"
  light-code-bg: "#e4ebf3"
  light-sky-top: "#7eafd8"
  light-sky-mid: "#b4d2ec"
  light-sky-bottom: "#dceaf6"
  light-sun: "#e8a317"
  light-cloud: "#f7fbfe"
  light-hill-far: "#9bb6cc"
  light-hill-mid: "#7fa0ba"
  light-hill-near: "#6489a6"
  light-hill-close: "#d5e1ec"
typography:
  display:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 5vw, 3.6rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.7rem"
    fontWeight: 700
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.55rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  prose:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
  code:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.9rem"
    lineHeight: 1.55
rounded:
  code: "16px"
  inline: "6px"
  icon: "8px"
spacing:
  pad: "32px"
  pad-narrow: "20px"
  max: "1080px"
  entry: "28px"
  nav: "22px"
  split: "48px"
  rail: "16rem"
components:
  wordmark:
    textColor: "{colors.name}"
    typography: "{typography.label}"
  wordmark-hover:
    textColor: "{colors.accent}"
  nav-link:
    textColor: "{colors.body}"
    typography: "{typography.label}"
  nav-link-current:
    textColor: "{colors.accent}"
  entry-title:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
  text-link:
    textColor: "{colors.ink}"
  text-link-hover:
    textColor: "{colors.accent}"
  prose-link:
    textColor: "{colors.accent}"
  code-block:
    backgroundColor: "{colors.code-bg}"
    textColor: "{colors.body}"
    rounded: "{rounded.code}"
    padding: "1rem 1.05rem"
  footer:
    textColor: "{colors.muted}"
    padding: "28px 0 36px"
---

# Design System: chinwalprasad.com

## Overview

**Creative North Star: "The Dusk Column"**

chinwalprasad.com opens under an original landscape band on every page. Dark mode keeps the night navy field, layered dusk hills, a pale moon, and stars. Light mode uses a daylight field, a sun, clouds, and a separate hill drawing. The header sits on that sky with the name in the scheme’s blue and Work, Projects, Notes, and a theme control beside it. Below the hills, a centered reading column carries the campus role, the shipped projects, and the notes as article rows. Figtree sets every interface string. Rose is the interactive accent.

The system refuses the flat white template portfolio. Dark remains the night scheme; light is a daylight counterpart, not a return to the old white Inter cards. There is no card chrome around the work and no second display face. Identity stays factual. Work, Projects, and Notes remain the sections. GitHub is the public outbound path from a project row and the only public contact.

The landscapes are site chrome, drawn in `DuskScene` and `DawnScene` and placed by the base layout on every page, including Work, Projects, Notes, the note reader, and 404. Home then splits the reading column from a short identity rail. The chosen scheme is stored as `chinwal-theme` and otherwise follows the visitor’s system preference.

**Key Characteristics:**
- Dark: night navy ground (`#070b14`) with warm ink (`#f4f1ea`), periwinkle name (`#9db4ff`), and rose accent (`#ff5d9a`)
- Light: daylight ground (`#eef3f8`) with deep ink (`#142033`), blue name (`#1a2f86`), and deep rose accent (`#7a0e39`)
- Figtree throughout, self-hosted as latin and latin-ext woff2, weights 400–700
- Original dusk landscape in dark mode and a different daylight landscape in light mode, both full-bleed on every page
- Centered column at most 1080px, with 32px side pad (20px at 800px and below)
- Article-style project and note rows separated by hairlines, with GitHub and Read more as bold ink links
- Header wordmark plus Work, Projects, Notes, and a theme toggle; footer with place, GitHub, and “Notes in Markdown”

## Colors

Two reading palettes share the same roles. Dark is a night navy field with warm paper ink, cool body mist, periwinkle for the name, and rose for interaction. Light is a daylight field with deep ink, a darker blue name, and a deeper rose so header text stays readable on the pale sky. Each scheme has its own landscape colors.

### Primary
- **Rose Accent** (`#ff5d9a`): Default link color, current section, hover on ink links, focus ring, selection wash, and prose links. Hover and the lighter interactive state use Rose Hover (`#ff8ab6`).

### Secondary
- **Periwinkle Name** (`#9db4ff`): Header wordmark and the favicon “P”. Hover on the wordmark turns Rose Accent.

### Neutral
- **Night Ground** (`#070b14`): Page background, skip-link fill, theme color, and favicon field. `color-scheme` is dark.
- **Warm Ink** (`#f4f1ea`): Body default, headings, entry titles, fact details, and bold action links at rest.
- **Body Mist** (`#d5dbe8`): Lede, deck, entry summaries, spec details, nav at rest, TOC links, and essay prose.
- **Muted Slate** (`#b7c0d1`): Role line, meta, fact terms, and footer text.
- **Hairline Navy** (`#243049`): Entry rules, fact rules, spec rules, TOC inline rule, code-block border, and footer rule.
- **Code Well** (`#10182a`): Fenced-block fill and inline-code fill.

Selection uses Rose Accent mixed at 35% with transparent, over Warm Ink. The moon highlight in the dusk scene is a literal `#fff6de` at 0.35 opacity.

### Landscape
- **Sky Top / Mid / Bottom** (`#0a1430`, `#16305c`, `#1d3d72`): Vertical dusk gradient behind the hills.
- **Moon** (`#f4e7c8`): Moon disc and star fills.
- **Hill Far / Mid / Near / Close** (`#2a4a86`, `#1b3564`, `#10203f`, `#0b1528`): Four stacked hill bands, lightest at the back.

### Light scheme
- **Daylight Ground** (`#eef3f8`): Light page background, skip-link fill, and theme color.
- **Deep Ink** (`#142033`): Light headings, entry titles, and bold action links at rest.
- **Deep Body** (`#2a3a4e`): Light lede, summaries, nav, and prose.
- **Slate Muted** (`#4d5d72`): Light role line, meta, fact terms, and footer text.
- **Hairline Mist** (`#c9d5e3`): Light rules and code-block borders.
- **Blue Name** (`#1a2f86`): Light header wordmark.
- **Deep Rose** (`#7a0e39`): Light links, current section, hover, and focus. Hover uses `#5c0b2b`.
- **Code Wash** (`#e4ebf3`): Light fenced-block and inline-code fill.
- **Day Sky Top / Mid / Bottom** (`#7eafd8`, `#b4d2ec`, `#dceaf6`): Light landscape sky.
- **Sun** (`#e8a317`) and **Cloud** (`#f7fbfe`): Light landscape sun and clouds.
- **Day Hill Far / Mid / Near / Close** (`#9bb6cc`, `#7fa0ba`, `#6489a6`, `#d5e1ec`): Light hill bands.

### Named Rules
**The Two Voices Rule.** The scheme’s name color belongs to the person in the header and the favicon. The scheme’s rose belongs to interaction: links, the current section, hover, and focus. Do not swap those roles.

**The Two Grounds Rule.** Dark uses Night Ground and the dusk landscape. Light uses Daylight Ground and the daylight landscape. Do not reuse the night drawing as the light background.

## Typography

**Display Font:** Figtree, ui-sans-serif, system-ui, sans-serif
**Body Font:** Figtree, ui-sans-serif, system-ui, sans-serif
**Label/Mono Font:** ui-monospace, SFMono-Regular, Menlo, monospace (code only)

Figtree is self-hosted (`/fonts/figtree-latin.woff2` and `/fonts/figtree-latin-ext.woff2`), `font-display: swap`, variable weight 400–700. The latin file is preloaded. `font-synthesis` is none. Monospace appears only in note code. Shiki ships `github-light` and `github-dark`, and the active scheme selects which one is shown.

### Hierarchy
- **Display** (700, clamp(2.4rem, 5vw, 3.6rem), 1.05, -0.035em): Home role heading, section page titles, essay title, and the 404 title. At 800px and below, 2.15rem.
- **Headline** (700, 1.7rem, -0.03em): Home section headings and the Work expertise heading.
- **Title** (700, 1.55rem, 1.2, -0.03em): Project and note entry titles. At 800px and below, 1.3rem.
- **Prose heading** (1.45rem, -0.03em): Note body `h2`, in Warm Ink.
- **Wordmark** (700, 1.15rem): Header name, in Periwinkle Name.
- **Role** (400, 1.25rem): Organization under the home heading, in Muted Slate.
- **Body** (400, 1.0625rem, 1.6): Default page text. Lede and deck sit at this size, Body Mist, max 38rem. Essay deck is 1.2rem.
- **Prose** (400, 1.125rem, 1.75, max 68ch): Note body copy.
- **Label** (600, 1rem): Section nav links.
- **Action** (700, inherit): View on GitHub, Read more, All notes, rail GitHub, and footer GitHub.
- **Code** (0.9rem, 1.55): Fenced note code. Inline code is 0.875em.
- **Meta** (400, 0.95rem): Dates, stack lines, reading time, and footer.

### Named Rules
**The One Face Rule.** Figtree is the interface face for wordmark, headings, body, nav, and notes. Monospace is reserved for code.

## Layout

The shell is a centered flex column: `width: min(1080px, calc(100% - 2 * 32px))`, full viewport height, main growing so the footer sits at the bottom. The dusk band is full viewport width and 320px tall, pulled out of the column with `100vw`. On pages that include the dusk scene, the header is absolutely placed over the sky with 28px top padding.

Home hero copy sits just under the hills. The home body is a split: the project and note lists in the main column, and a 16rem identity rail with a 48px gap. The rail is sticky at 24px from the top and repeats role, organization, department, place, and GitHub.

Section pages use a page head at 48px 0 12px. Content sections pad 36px 0 12px. Entry rows pad 28px 0. Work facts sit in a four-column grid with an 18px gap. Expertise is a definition list: 10rem term column, 1rem gap, 16px 0 row padding, hairline rules.

The note reader centers an essay at max 42rem. From 1100px up, a 13rem table-of-contents rail sits to the right of that column; below 1100px the same list sits inline under the deck.

At 800px and below, pad drops to 20px, the dusk band is 210px, the header wraps, the home split and fact grid become one column, spec rows stack, and the type tightens as listed above. The 404 block pads 96px 0 72px.

Spacing that repeats: 22px nav gap, 28px entry pad, 32px / 20px page pad, 48px home split and footer lead-in.

## Elevation & Depth

The site is flat. Resting surfaces share the active scheme’s ground and separate with hairlines. Depth comes from the landscape’s stacked hills and sky gradient, not from shadows. No `box-shadow` is declared.

### Named Rules
**The Flat Ground Rule.** Keep the page, rows, facts, specs, code blocks, and footer on the active scheme’s ground. Separate them with a 1px hairline in that scheme. Do not lift chrome with shadows.

## Shapes

The reading UI is mostly square. Fenced code blocks use a 16px radius. Inline code uses 6px. The favicon is a 32×32 Night Ground square with 8px corners and a Periwinkle Name “P”; that radius stays on the icon. The dusk band clips to a wavy hill silhouette.

Focus is a 2px Rose Accent outline with 3px offset. Links underline with `text-underline-offset: 0.18em` when underlined. Most action links have no underline at rest.

## Components

### Navigation
The header is a space-between row: wordmark on the left, then the three section links and a theme toggle on the right. The wordmark is the scheme’s name color, weight 700, 1.15rem, no underline; hover turns it the scheme’s rose. Nav links are 1rem, weight 600, body color, no underline, 22px gap. Hover and `aria-current="page"` use the scheme’s rose. The theme toggle is a 2.25rem icon button with an authored sun or moon SVG and an accessible name that states the scheme it will switch to. The skip link is off-canvas until focused.

### Landscapes
Dark mode shows the original dusk SVG: sky gradient, scattered moon-colored stars, a moon disc with a lighter highlight, and four hill bands, clipped to a wavy lower edge. Light mode shows a different daylight SVG: pale sky, a sun, clouds, and its own hill bands, clipped to a wavy lower edge. Both are decorative (`aria-hidden`). When motion is allowed, the visible scene fades in over 700ms from 0.35 opacity and 10px down, with `cubic-bezier(0.16, 1, 0.3, 1)`. Reduced motion leaves it still.

### Entry rows
Projects and notes are article rows, not cards. Each row has a hairline top; the last row also has a hairline bottom. Titles are Warm Ink. Summaries are Body Mist at max 42rem. Project rows end with “View on GitHub”. Note rows open with a muted date, link the title, and end with “Read more”. The Projects page also shows a muted stack line. Title links and action links turn Rose Accent on hover.

### Home rail
A sticky identity stack: bold role, then organization, department, and place in Body Mist, then a bold ink GitHub link that turns Rose Accent on hover. At 800px and below it sits under the lists.

### Facts and specs
Work facts are a four-column definition grid with muted terms, bold details, and a bottom hairline. Expertise rows are hairline-separated definition rows: bold term, Body Mist detail, stacking on small screens.

### Links
Default and prose links are Rose Accent. Entry actions, back links, rail GitHub, and footer GitHub are bold Warm Ink, no underline at rest, Rose Accent on hover.

### Note reader
Back link “All notes”, meta line (date, tags, reading minutes), essay title, deck, optional table of contents, then prose. The contents label reads “Table of contents”. Contents links are Body Mist and turn Rose Accent on hover. Fenced blocks are Hairline Navy, 16px radius, Code Well fill, 0.9rem / 1.55, pad 1rem 1.05rem. Inline code is monospace, 0.875em, Code Well fill, 6px radius.

### Footer
Hairline top rule, muted 0.95rem, wrapping row: Springfield, Illinois; GitHub; Notes in Markdown. Pad 28px 0 36px, with 48px above.

### Missing
The 404 uses the display title “Missing”, a Body Mist sentence, and a bold ink link home.

## Do's and Don'ts

### Do:
- **Do** keep the dark palette on Night Ground (`#070b14`) and the light palette on Daylight Ground (`#eef3f8`).
- **Do** set interface type in Figtree, with the self-hosted latin and latin-ext files.
- **Do** keep the original dusk landscape for dark mode and the daylight landscape for light mode, both as the opening band on every page.
- **Do** persist an explicit theme choice and otherwise follow the visitor’s system preference.
- **Do** keep the centered column at most 1080px and the 32px / 20px pad.
- **Do** present projects and notes as hairline article rows, with GitHub as the project outbound link.
- **Do** keep Work, Projects, and Notes in the header, with the current section in Rose Accent.
- **Do** keep a 2px Rose Accent focus ring with 3px offset, and honor reduced motion on the dusk entrance.
- **Do** keep GitHub as the only public contact.

### Don't:
- **Don't** return to the old white Inter card portfolio, and do not reuse the dusk drawing as the light-mode background.
- **Don't** copy joshwcomeau.com assets, fonts, illustrations, or source.
- **Don't** introduce a display face other than Figtree for headings or the wordmark.
- **Don't** use monospace as decoration outside code.
- **Don't** box projects or notes in cards, or lift the page with shadows.
- **Don't** invent claims, testimonials, metrics, or extra public contact beyond GitHub.
- **Don't** replace Work, Projects, and Notes with a different information structure.
