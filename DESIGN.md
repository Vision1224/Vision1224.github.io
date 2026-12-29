---
version: alpha
name: Damian Valencia portfolio
description: White gallery design of vision1224.github.io. Black, white and warm grays, set in Inter.
colors:
  primary: "#141414"
  secondary: "#6b6b66"
  secondary-strong: "#5c5c57"
  surface: "#ffffff"
  surface-container: "#f0f0ec"
  surface-container-hover: "#e9e9e3"
  outline: "#e4e4df"
  on-primary: "#ffffff"
  on-primary-muted: "#c9c9c4"
typography:
  headline-display: { fontFamily: Inter, fontSize: 3.4rem, fontWeight: 500, lineHeight: 1.12, letterSpacing: -0.035em }
  headline-lg: { fontFamily: Inter, fontSize: 2.6rem, fontWeight: 400, lineHeight: 1.55, letterSpacing: -0.03em }
  headline-md: { fontFamily: Inter, fontSize: 2.1rem, fontWeight: 500, lineHeight: 1.2, letterSpacing: -0.025em }
  headline-sm: { fontFamily: Inter, fontSize: 1.25rem, fontWeight: 500, lineHeight: 1.25, letterSpacing: -0.02em }
  stat: { fontFamily: Inter, fontSize: 2.8rem, fontWeight: 400, lineHeight: 1.1, letterSpacing: -0.03em }
  lead: { fontFamily: Inter, fontSize: 1.15rem, fontWeight: 400, lineHeight: 1.55 }
  body-md: { fontFamily: Inter, fontSize: 16px, fontWeight: 400, lineHeight: 1.55 }
  label-section: { fontFamily: Inter, fontSize: 15px, fontWeight: 500, lineHeight: 1.55 }
  label-button: { fontFamily: Inter, fontSize: 14px, fontWeight: 500 }
  body-sm: { fontFamily: Inter, fontSize: 13px, fontWeight: 400, lineHeight: 1.55 }
  label-feature: { fontFamily: Inter, fontSize: 13px, fontWeight: 500, lineHeight: 1.55 }
  code: { fontFamily: "ui-monospace, Menlo, Consolas, monospace", fontSize: 12px, fontWeight: 400, lineHeight: 1.6 }
  code-preview: { fontFamily: "ui-monospace, Menlo, Consolas, monospace", fontSize: 11px, fontWeight: 400, lineHeight: 1.9 }
rounded:
  xs: 3px
  sm: 6px
  md: 8px
  lg: 12px
  full: 99px
spacing:
  page-margin: 20px
  page-max: 1180px
  grid-column: 24px
  grid-row: 40px
  card: 24px
  section: 64px
motion:
  button-lift: { duration: 250ms, timingFunction: "cubic-bezier(.3,1.6,.5,1)" }
  menu-highlight: { duration: 450ms, timingFunction: "cubic-bezier(.3,1,.4,1)" }
  card-hover: { duration: 500ms, timingFunction: "cubic-bezier(.2,1,.3,1)" }
  intro-rise: { duration: 800ms, timingFunction: "cubic-bezier(.16,1,.3,1)" }
  section-reveal: { duration: 900ms, timingFunction: "cubic-bezier(.16,1,.3,1)" }
components:
  page: { backgroundColor: "{colors.surface}", textColor: "{colors.primary}", typography: "{typography.body-md}" }
  text-muted: { backgroundColor: "{colors.surface}", textColor: "{colors.secondary}" }
  button: { backgroundColor: "{colors.surface}", textColor: "{colors.primary}", typography: "{typography.label-button}", rounded: "{rounded.full}", padding: 10px 18px }
  button-primary: { backgroundColor: "{colors.primary}", textColor: "{colors.on-primary}", typography: "{typography.label-button}", rounded: "{rounded.full}", padding: 10px 18px }
  section-count: { backgroundColor: "{colors.surface-container}", textColor: "{colors.primary}", rounded: "{rounded.full}", padding: 3px 9px }
  card-preview: { backgroundColor: "{colors.surface-container}", rounded: "{rounded.lg}", padding: 7% }
  card-preview-hover: { backgroundColor: "{colors.surface-container-hover}" }
  card-preview-code: { backgroundColor: "{colors.surface}", textColor: "{colors.primary}", typography: "{typography.code-preview}", rounded: "{rounded.sm}", padding: 14px }
  card-preview-code-muted: { backgroundColor: "{colors.surface}", textColor: "{colors.secondary}" }
  panel: { backgroundColor: "{colors.surface-container}", textColor: "{colors.primary}", rounded: "{rounded.lg}", padding: "{spacing.card}" }
  panel-label: { backgroundColor: "{colors.surface-container}", textColor: "{colors.secondary}", typography: "{typography.body-sm}" }
  panel-note: { backgroundColor: "{colors.surface-container}", textColor: "{colors.secondary-strong}" }
  panel-feature: { backgroundColor: "{colors.primary}", textColor: "{colors.on-primary}", rounded: "{rounded.lg}", padding: 32px }
  panel-feature-label: { backgroundColor: "{colors.primary}", textColor: "{colors.on-primary-muted}", typography: "{typography.label-feature}" }
  code-pane: { backgroundColor: "{colors.surface}", textColor: "{colors.primary}", typography: "{typography.code}", rounded: "{rounded.md}", padding: 12px }
  code-mark: { backgroundColor: "{colors.primary}", textColor: "{colors.on-primary}", rounded: "{rounded.xs}" }
---

# Damian Valencia portfolio

This file describes the live site at vision1224.github.io as `site.css` builds it. It is a record, not a redesign. When the two differ, `site.css` is what visitors see, so fix this file.

## Overview

A quiet white gallery: the work is the only thing with detail. One typeface, black and warm grays, soft gray tiles, pill-shaped controls and plenty of space. The readers are recruiters and hiring managers, on a phone as often as a desktop. The site is light only.

## Colors

There is no accent hue. Emphasis comes from black fill, size and space.

- **Primary (#141414):** text, the main button, the feature panel, status dots and the focus ring.
- **Secondary (#6b6b66):** the quieter half of a headline, captions and dates.
- **Secondary strong (#5c5c57):** small notes on gray panels, such as the demo and chat help text.
- **Surface (#ffffff):** the page, the menu, buttons, inputs and code panes.
- **Surface container (#f0f0ec):** preview tiles, panels and count badges. Preview tiles darken to #e9e9e3 on hover.
- **Outline (#e4e4df):** hairline dividers and control borders.
- **On primary (#ffffff) and muted (#c9c9c4):** text and labels on black.

Every text and background pair listed under components meets WCAG AA (4.5:1). The tightest is secondary on surface container, at 4.69:1.

The outline color is 1.28:1 against white. It is fine as a divider, but it must not be the only thing that marks a control or a state (WCAG asks 3:1 for that). On the live site, buttons carry a text label, while the empty question box and the demo editor are marked mainly by this faint border.

## Typography

Inter (self-hosted, `fonts/inter.woff2`) for everything, falling back to system fonts. Code uses the system monospace.

Buttons keep the font's normal line height. The main headline and titles are medium (500), the large statement lines are regular (400), and only small labels such as job titles go to 600. All have tighter letter spacing as they grow. The tokens give the largest size. These shrink with the screen:

| Token | CSS size |
|---|---|
| headline-display | `clamp(2rem, 4.6vw, 3.4rem)` |
| headline-lg | `clamp(1.6rem, 4vw, 2.6rem)` |
| headline-md | `clamp(1.5rem, 3vw, 2.1rem)` |
| stat | `clamp(1.9rem, 4vw, 2.8rem)` |

## Layout

One centered column, at most 1180px wide, with 20px on each side. Sections start 64px below the previous one with a number badge and a name. Most then have a short statement whose second half is gray.

Tool cards sit three across, two below 900px and one below 620px. Case studies and demo panes go to one column below 900px. A small floating menu stays at the top center, and tightens below 420px.

## Elevation & Depth

Flat. Gray fills and hairlines separate things. Shadows appear in only three places: under the floating menu (`0 6px 20px rgba(0,0,0,.07)`), under a hovered button (`0 8px 18px rgba(0,0,0,.1)`) and under a hovered preview (`0 22px 40px -16px rgba(0,0,0,.25)`).

## Shapes

Controls are pills. Panels and tiles have 12px corners, code panes 8px, small previews 6px.

## Motion & Micro-interaction

Headline words rise in turn, sections fade up as they enter, and preview lines type in. The lift, shadow and fill on buttons and cards apply only on devices that can hover. Everything is visible without motion, and `prefers-reduced-motion` turns it off.

## Voice & Content Strategy

- Plain, first person and specific. Say what was built and what changed.
- Sentence case for headings and buttons.
- Action buttons say what they do: "Email me", "Download resume", "Run". Links to a profile just name it.
- Say when data is made up and what a number does or does not prove.
- Claims about work match the resume.

## Components

- **Buttons:** white with a hairline border, or solid black for the one main action in a group. Hover lifts them 2px.
- **Tool card:** a 4:3 gray tile holding a short real-looking output in monospace, then name, status dot, one line and proof links. The whole card is clickable.
- **Panels:** gray with 12px corners. The lead case study is inverted to black.
- **Focus:** a 2px primary outline, 3px away, on every focusable element.

## Do's and Don'ts

- Do reuse these tokens for a new page or a product's web report.
- Don't add an accent color to the portfolio. In a report that needs severity colors, keep them for severity only and always print the word too.
- Don't put secondary text on anything darker than surface container. It drops below 4.5:1 on the hover gray.
- Don't use color alone to carry a state.

## Where the products differ today

These have their own look and were not changed:

| Product | What it uses now |
|---|---|
| Cybersecurity Automation HTML report | System fonts, cool slate and navy blues, colored severity badges |
| SSIS Package Validator | Standard terminal colors for pass, fail and severity |

A terminal tool should keep colors that suit a terminal. The HTML report is the one place where adopting these tokens would make a visible difference.
