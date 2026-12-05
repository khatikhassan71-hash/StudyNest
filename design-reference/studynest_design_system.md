---
name: "StudyNest Pastel"
description: "A calm, cheerful, pastel-toned design system for StudyNest, an AI-powered smart study assistant styled like a modern student notebook."
---

## Overview

StudyNest feels like a calm, sunlit desk with pastel stationery, soft rounded index cards, and clean ink typography. Designed for students, it trades harsh clinical borders and high-contrast glare for generous whitespace, soothing lavender and mint accents, and tactile card elevation. Every surface invites focus without anxiety.

## Colors

The palette pairs a warm, ultra-light lavender-tinted paper background (`#FBF8FF`) with crisp white cards (`#FFFFFF`) and five signature stationery pastels: primary lavender (`#B8A4F0`), mint (`#BFEBD7`), peach (`#FFD6C0`), baby blue (`#BFDDFB`), and butter yellow (`#FFF2B8`). Typography uses deep indigo (`#2D2A3E`) for primary ink and muted slate-violet (`#7A7592`) for secondary metadata.

- **Primary Lavender (`#B8A4F0`):** Anchors primary actions, active tabs, user chat bubbles, and brand highlights, paired with dark indigo text (`#2D2A3E`) for effortless readability.
- **Pastel Accents:** Mint (`#BFEBD7`) signals correct answers and mastery; peach (`#FFD6C0`), baby blue (`#BFDDFB`), and butter yellow (`#FFF2B8`) color-code study tools, notes highlights, and feature cards.
- **Semantic Feedback:** Soft red (`#FFDAD8` with `#670211` text) indicates incorrect quiz choices gently without harsh alarm.

```yaml
colors:
  surface: "#FBF8FF"
  on-surface: "#2D2A3E"
  on-surface-variant: "#5F5C72"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F5EEFF"
  surface-container: "#E8DDFF"
  surface-container-high: "#DDD0FA"
  primary: "#B8A4F0"
  on-primary: "#2D2A3E"
  primary-container: "#E8DDFF"
  on-primary-container: "#210A51"
  primary-strong: "#655398"
  on-primary-strong: "#FFFFFF"
  mint: "#BFEBD7"
  on-mint: "#0C372A"
  mint-soft: "#E7F9F0"
  peach: "#FFD6C0"
  on-peach: "#432B1C"
  peach-soft: "#FFEDE5"
  baby-blue: "#BFDDFB"
  on-baby-blue: "#13334A"
  baby-blue-soft: "#E7F2FF"
  butter-yellow: "#FFF2B8"
  on-butter-yellow: "#373007"
  butter-yellow-soft: "#FFF9DC"
  soft-red: "#FFDAD8"
  on-soft-red: "#670211"
  outline: "#C9C3DD"
  outline-variant: "#E5DFFA"
  muted-text: "#7A7592"
```

## Typography

**Plus Jakarta Sans** drives both display headlines and body copy with friendly geometric proportions, open counters, and crisp legibility across long study notes and flashcards. **Source Code Pro** handles numeric counters, timestamps, and study progress ratios (`5 / 20`).

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 56px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

StudyNest uses a desktop-first **Fixed-Max-Width Grid** (`1200px` for marketing and focused flows, full-bleed fluid shell with a `260px` sidebar for the Dashboard and Study Workspace) built on an 8px spacing rhythm. Generous outer padding and breathing room around cards keep study sessions calm and uncluttered. On smaller viewports (`< 768px`), multi-column grids collapse to a single column and sidebars tuck into a compact top header.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 56px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy relies on **Ambient Shadows** and **Tonal Layers** rather than harsh borders. White cards float above the `#FBF8FF` canvas with diffused, lavender-tinted shadows (`0 10px 30px -8px rgba(45, 42, 62, 0.06)` and `0 2px 8px -2px rgba(45, 42, 62, 0.04)`). Interactive cards lift subtly on hover, while borders—when used at all—remain ultra-soft (`1px solid #E5DFFA`). Never use harsh black borders.

## Shapes

Generous rounded corners (`20px` to `24px`) give every card, modal, and input container the friendly warmth of physical stationery. Buttons and pills use `9999px` (full pill) or `16px` (`lg`), while nested elements step down to `12px` (`md`).

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is gentle, tactile, and unhurried—like turning a notebook page or flipping a flashcard. Button presses and hover lifts settle in `150ms`, while flashcard 3D flips and progress transitions take `300ms` with a smooth deceleration curve.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  card-flip:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Encouraging, clear, and student-friendly—never robotic or overly academic. ("Turn any content into easy study material", "Got it", "Review again").
- **Capitalisation:** Sentence case for headings, labels, and navigation items; title case only for product and feature names (`Smart Notes`, `StudyNest`).
- **Button and action labels:** Action-oriented verb phrases (`Start Studying`, `Generate Study Material`, `Review again`).
- **Numbers & dates:** Tabular figures for quiz scores (`85%`), flashcard counters (`5 / 20`), and short readable dates (`Dec 4, 2026`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
