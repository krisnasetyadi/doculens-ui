---
version: alpha
name: Ocullar
description: >-
  A universal visual language: navy ink on cool neutral surfaces, one decisive
  blue for action, a warm signal for position, a highlighter yellow for marked
  text, soft radii and pill controls. It defines how things look, behave and
  read. It never defines what a screen contains or how a screen is arranged.
colors:
  # ---------- primitives ----------
  ink-950: "#050E24"
  ink-900: "#111E34"
  slate-700: "#4C5969"
  slate-600: "#616B7F"
  slate-500: "#7D8798"
  slate-300: "#CDD2DA"
  slate-200: "#E3E6EB"
  slate-100: "#EEF0F3"
  slate-50: "#F7F8FA"
  white: "#FFFFFF"
  blue-50: "#EEF3FE"
  blue-100: "#E1EBFF"
  blue-200: "#B9CDF5"
  blue-300: "#A9C3FF"
  blue-400: "#82A8FF"
  blue-600: "#2159D8"
  blue-700: "#1A49BF"
  night-950: "#0C0E13"
  night-900: "#15181F"
  night-800: "#1D2129"
  night-700: "#272C36"
  night-600: "#353B47"
  night-blue: "#1B2640"
  # ---------- roles, light (default) ----------
  light:
    canvas: "#F7F8FA"
    surface: "#FFFFFF"
    surface-muted: "#EEF0F3"
    surface-hover: "#F7F8FA"
    surface-row-hover: "#F8FAFF"
    surface-selected: "#EEF3FE"
    surface-inverse: "#111E34"
    on-surface: "#111E34"
    on-surface-secondary: "#4C5969"
    on-surface-tertiary: "#616B7F"
    on-surface-inverse: "#FFFFFF"
    link: "#2159D8"
    border-subtle: "#E3E6EB"
    border-strong: "#CDD2DA"
    border-control: "#7D8798"
    border-control-hover: "#4C5969"
    primary: "#2159D8"
    primary-hover: "#1A49BF"
    on-primary: "#FFFFFF"
    primary-subtle: "#EEF3FE"
    on-primary-subtle: "#2159D8"
    focus: "#2159D8"
    signal: "#C9641A"
    scrim: "#0419346B"
    info-bg: "#E1EBFF"
    info-text: "#2658AC"
    info-border: "#B9CDF5"
    info-indicator: "#2159D8"
    success-bg: "#DBF5E9"
    success-text: "#067647"
    success-border: "#A7DCC2"
    success-indicator: "#319667"
    warning-bg: "#FFF0D9"
    warning-text: "#B54708"
    warning-border: "#F2C98F"
    warning-indicator: "#E39832"
    danger-bg: "#FDE8E6"
    danger-text: "#B42318"
    danger-border: "#F3B4AD"
    danger-indicator: "#D93B2B"
  # ---------- roles, dark (same names) ----------
  dark:
    canvas: "#0C0E13"
    surface: "#15181F"
    surface-muted: "#1D2129"
    surface-hover: "#0C0E13"
    surface-row-hover: "#171E2C"
    surface-selected: "#1B2640"
    surface-inverse: "#E6EDFF"
    on-surface: "#ECEEF2"
    on-surface-secondary: "#9BA3B1"
    on-surface-tertiary: "#8A93A3"
    on-surface-inverse: "#111E34"
    link: "#82A8FF"
    border-subtle: "#272C36"
    border-strong: "#353B47"
    border-control: "#717A8B"
    border-control-hover: "#888D9A"
    primary: "#82A8FF"
    primary-hover: "#A9C3FF"
    on-primary: "#0C0E13"
    primary-subtle: "#1B2640"
    on-primary-subtle: "#A9C3FF"
    focus: "#82A8FF"
    signal: "#FFBD89"
    scrim: "#00040E99"
    info-bg: "#242C3E"
    info-text: "#B7CDFF"
    info-border: "#374567"
    info-indicator: "#8FB3FF"
    success-bg: "#1D2E2E"
    success-text: "#7BDEB5"
    success-border: "#284F45"
    success-indicator: "#4FC596"
    warning-bg: "#312C27"
    warning-text: "#FFCA83"
    warning-border: "#5B4933"
    warning-indicator: "#F0B05E"
    danger-bg: "#332529"
    danger-text: "#FFA69F"
    danger-border: "#603738"
    danger-indicator: "#FF7A6E"
  # ---------- roles that are the same in both modes ----------
  danger-fill: "#B42318"
  danger-fill-hover: "#971D14"
  on-danger-fill: "#FFFFFF"
  highlight: "#FFDE99"
  on-highlight: "#111E34"
  selection: "#F9C898"
  on-selection: "#111E34"
  toast: "#111E34"
  on-toast: "#FFFFFF"
  on-toast-secondary: "#C6D2E8"
  on-toast-link: "#9FBFFF"
  # ---------- category hues: identity only, never status ----------
  category-red: "#DF4935"
  category-orange: "#D9731F"
  category-green: "#108253"
  category-teal: "#029571"
  category-sky: "#2374C9"
  category-blue: "#2B6FD6"
  category-indigo: "#425AD2"
  category-violet: "#8765CE"
  category-slate: "#607089"
typography:
  display-xl:
    fontFamily: Manrope
    fontSize: 78px
    fontWeight: 490
    lineHeight: 1.08
    letterSpacing: -0.058em
  display-lg:
    fontFamily: Manrope
    fontSize: 64px
    fontWeight: 480
    lineHeight: 1.08
    letterSpacing: -0.058em
  display-md:
    fontFamily: Manrope
    fontSize: 48px
    fontWeight: 520
    lineHeight: 1.1
    letterSpacing: -0.05em
  headline-lg:
    fontFamily: Manrope
    fontSize: 34px
    fontWeight: 520
    lineHeight: 1.18
    letterSpacing: -0.045em
  headline-md:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: 560
    lineHeight: 1.25
    letterSpacing: -0.035em
  title-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: 650
    lineHeight: 1.34
    letterSpacing: -0.03em
  title-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: 650
    lineHeight: 1.5
    letterSpacing: -0.015em
  title-sm:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.43
    letterSpacing: -0.015em
  lead:
    fontFamily: Manrope
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.52
    letterSpacing: -0.025em
  body-md:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.52
    letterSpacing: -0.018em
  body-sm:
    fontFamily: Manrope
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: -0.01em
  label-lg:
    fontFamily: Manrope
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.027em
  label-md:
    fontFamily: Manrope
    fontSize: 13px
    fontWeight: 650
    lineHeight: 1.54
    letterSpacing: -0.02em
  label-sm:
    fontFamily: Manrope
    fontSize: 12.5px
    fontWeight: 650
    lineHeight: 1.6
    letterSpacing: 0em
  caption:
    fontFamily: Manrope
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.34
    letterSpacing: 0em
  overline:
    fontFamily: Manrope
    fontSize: 11px
    fontWeight: 700
    lineHeight: 1.45
    letterSpacing: 0.09em
spacing:
  "2": 2px
  "4": 4px
  "6": 6px
  "8": 8px
  "12": 12px
  "16": 16px
  "20": 20px
  "24": 24px
  "32": 32px
  "48": 48px
  "64": 64px
  "96": 96px
  control-xs: 28px
  control-sm: 32px
  control-md: 36px
  field: 40px
  control-lg: 44px
  control-xl: 52px
  touch-target: 44px
  measure: 670px
rounded:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 12px
  xl: 16px
  2xl: 24px
  full: 999px
motion:
  press: { duration: 100ms, timingFunction: "cubic-bezier(0.2, 0.7, 0.15, 1)" }
  state-change: { duration: 150ms, timingFunction: "cubic-bezier(0.2, 0.7, 0.15, 1)" }
  enter-small: { duration: 200ms, timingFunction: "cubic-bezier(0.2, 0.7, 0.15, 1)" }
  enter-large: { duration: 300ms, timingFunction: "cubic-bezier(0.2, 0.7, 0.15, 1)" }
  exit: { duration: 150ms, timingFunction: ease-in }
  theme-change: { duration: 220ms, timingFunction: ease }
  emphasis: { duration: 720ms, timingFunction: "cubic-bezier(0.2, 0.7, 0.15, 1)" }
  reveal: { duration: 850ms, timingFunction: "cubic-bezier(0.2, 0.7, 0.15, 1)" }
  spinner: { duration: 700ms, timingFunction: linear }
components:
  button-primary:
    backgroundColor: "{colors.light.primary}"
    textColor: "{colors.light.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    height: "{spacing.control-md}"
    padding: "{spacing.16}"
  button-primary-hover:
    backgroundColor: "{colors.light.primary-hover}"
    textColor: "{colors.light.on-primary}"
  button-secondary:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.on-surface}"
    borderColor: "{colors.light.border-strong}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    height: "{spacing.control-md}"
    padding: "{spacing.16}"
  button-secondary-hover:
    backgroundColor: "{colors.light.primary-subtle}"
    textColor: "{colors.light.on-surface}"
  button-ghost:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.on-surface-secondary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    height: "{spacing.control-md}"
    padding: "{spacing.16}"
  button-ghost-hover:
    backgroundColor: "{colors.light.primary-subtle}"
    textColor: "{colors.light.on-primary-subtle}"
  button-danger:
    backgroundColor: "{colors.danger-fill}"
    textColor: "{colors.on-danger-fill}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    height: "{spacing.control-md}"
    padding: "{spacing.16}"
  button-danger-hover:
    backgroundColor: "{colors.danger-fill-hover}"
    textColor: "{colors.on-danger-fill}"
  icon-button:
    textColor: "{colors.light.on-surface-secondary}"
    rounded: "{rounded.full}"
    size: "{spacing.field}"
  field:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.on-surface}"
    borderColor: "{colors.light.border-control}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    height: "{spacing.field}"
    padding: "{spacing.12}"
  field-focus:
    borderColor: "{colors.light.focus}"
  field-error:
    borderColor: "{colors.light.danger-text}"
  control-on:
    backgroundColor: "{colors.light.primary}"
    textColor: "{colors.light.on-primary}"
  chip:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.on-surface-secondary}"
    borderColor: "{colors.light.border-subtle}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    height: "{spacing.control-sm}"
    padding: "{spacing.12}"
  chip-selected:
    backgroundColor: "{colors.light.surface-inverse}"
    textColor: "{colors.light.on-surface-inverse}"
  tab-selected:
    backgroundColor: "{colors.light.primary-subtle}"
    textColor: "{colors.light.on-primary-subtle}"
    borderColor: "{colors.light.primary}"
    rounded: "{rounded.full}"
  selectable-item:
    textColor: "{colors.light.on-surface-secondary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    height: "{spacing.field}"
    padding: "{spacing.12}"
  selectable-item-current:
    backgroundColor: "{colors.light.surface-selected}"
    textColor: "{colors.light.on-primary-subtle}"
  badge-info:
    backgroundColor: "{colors.light.info-bg}"
    textColor: "{colors.light.info-text}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: "{spacing.8}"
  alert-info:
    backgroundColor: "{colors.light.info-bg}"
    textColor: "{colors.light.on-surface}"
    borderColor: "{colors.light.info-border}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.lg}"
    padding: "{spacing.12}"
  badge-success:
    backgroundColor: "{colors.light.success-bg}"
    textColor: "{colors.light.success-text}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: "{spacing.8}"
  alert-success:
    backgroundColor: "{colors.light.success-bg}"
    textColor: "{colors.light.on-surface}"
    borderColor: "{colors.light.success-border}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.lg}"
    padding: "{spacing.12}"
  badge-warning:
    backgroundColor: "{colors.light.warning-bg}"
    textColor: "{colors.light.warning-text}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: "{spacing.8}"
  alert-warning:
    backgroundColor: "{colors.light.warning-bg}"
    textColor: "{colors.light.on-surface}"
    borderColor: "{colors.light.warning-border}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.lg}"
    padding: "{spacing.12}"
  badge-danger:
    backgroundColor: "{colors.light.danger-bg}"
    textColor: "{colors.light.danger-text}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: "{spacing.8}"
  alert-danger:
    backgroundColor: "{colors.light.danger-bg}"
    textColor: "{colors.light.on-surface}"
    borderColor: "{colors.light.danger-border}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.lg}"
    padding: "{spacing.12}"
  tag:
    backgroundColor: "{colors.light.surface-muted}"
    textColor: "{colors.light.on-surface-secondary}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: "{spacing.8}"
  avatar:
    backgroundColor: "{colors.light.primary}"
    textColor: "{colors.light.on-primary}"
    rounded: "{rounded.full}"
    size: "{spacing.control-md}"
  card:
    backgroundColor: "{colors.light.surface}"
    borderColor: "{colors.light.border-subtle}"
    rounded: "{rounded.xl}"
    padding: "{spacing.16}"
  row-hover:
    backgroundColor: "{colors.light.surface-row-hover}"
  row-selected:
    backgroundColor: "{colors.light.surface-selected}"
  toast:
    backgroundColor: "{colors.toast}"
    textColor: "{colors.on-toast}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.lg}"
    padding: "{spacing.12}"
  progress-track:
    backgroundColor: "{colors.light.surface-muted}"
    rounded: "{rounded.full}"
    height: "{spacing.6}"
  progress-fill:
    backgroundColor: "{colors.light.primary}"
    rounded: "{rounded.full}"
  dialog:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.on-surface}"
    rounded: "{rounded.xl}"
    padding: "{spacing.20}"
  menu:
    backgroundColor: "{colors.light.surface}"
    borderColor: "{colors.light.border-subtle}"
    rounded: "{rounded.lg}"
    padding: "{spacing.4}"
  menu-item:
    textColor: "{colors.light.on-surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    height: "{spacing.control-sm}"
    padding: "{spacing.8}"
  menu-item-hover:
    backgroundColor: "{colors.light.surface-hover}"
  tooltip:
    backgroundColor: "{colors.light.surface-inverse}"
    textColor: "{colors.light.on-surface-inverse}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: "{spacing.6}"
  highlight:
    backgroundColor: "{colors.highlight}"
    textColor: "{colors.on-highlight}"
    rounded: "{rounded.xs}"
---

# Ocullar Design System

## Overview

Navy ink on cool neutral surfaces, one confident blue for action, and warmth used sparingly. Controls are soft pills, containers have generous radii, and large headlines are light in weight and tightly tracked. The result should feel precise, calm and professional.

### Scope

This is a visual language, not a blueprint. It works for any product, screen or medium.

| This file decides | This file does not decide |
|---|---|
| Color, type, spacing steps, radii, depth, icons, motion | Which screens exist and what they contain |
| How each component looks in every state | Which components a screen uses, how many, and where they go |
| How components behave and what they announce | Page structure, regions, column counts, widths and order |
| How interface text is written | Features, navigation model, information architecture |

Arrangement comes from the brief, the content and the task. Two products can follow this file completely and look nothing alike in structure. If a rule here seems to suggest a layout, that is not its intent: follow the brief.

### Character

| Trait | In practice |
|---|---|
| **Precise** | Exact numbers, exact dates, labels that name the thing itself |
| **Calm** | Neutral surfaces, short motion, color spent only on meaning |
| **Trustworthy** | Plain sentences, honest errors, no surprise deletions |
| **Soft** | Pills and round corners, thin edges, light shadows |

### Principles

1. **Color means something.** Blue is action or selection, warm orange is position, yellow is marked text, status colors are status. Everything else is neutral.
2. **One loud action per decision.** When several actions sit together, only one is `button-primary`.
3. **Never color alone.** Every state also has text, an icon or a shape change.
4. **Hierarchy before decoration.** Use size, weight and space first, then an edge, then a shadow. Stop as soon as the hierarchy is clear.
5. **Always show the state of the data.** Say what is happening, what changed and what to do next.

### Two registers

Choose one register for each piece of work. They share every token and differ only in intensity.

| | Functional | Expressive |
|---|---|---|
| For | Doing a task | Explaining, introducing, persuading |
| Type | `headline-lg` and smaller | `display-*` with `lead` |
| Controls | `control-md` | `control-xl` |
| Space | Steps up to 32 | Steps from 32 up |
| Motion | Feedback only, up to 300ms | May add `reveal` and `emphasis` |

## Colors

Use roles, never primitives, in components. `light.*` and `dark.*` share the same names, so a theme switch only swaps the group.

### Roles

| Role | Light | Dark | Use for | Not for |
|---|---|---|---|---|
| `canvas` | #F7F8FA | #0C0E13 | The background everything sits on | Containers |
| `surface` | #FFFFFF | #15181F | Containers, fields, layers | The outermost background |
| `surface-muted` | #EEF0F3 | #1D2129 | Tracks, skeletons, neutral badges | Selection |
| `surface-selected` | #EEF3FE | #1B2640 | Selected or current items | Status |
| `surface-inverse` | #111E34 | #E6EDFF | Tooltips, selected chips | Large areas |
| `on-surface` | #111E34 | #ECEEF2 | Headings and main text | Disabled text |
| `on-surface-secondary` | #4C5969 | #9BA3B1 | Supporting text, resting controls | Main headings |
| `on-surface-tertiary` | #616B7F | #8A93A3 | Metadata, placeholders, help | Anything needed to act |
| `link` | #2159D8 | #82A8FF | Links and inline actions | Plain text |
| `border-subtle` | #E3E6EB | #272C36 | Edges and dividers | Field borders |
| `border-strong` | #CDD2DA | #353B47 | Secondary button edge, hovered container | Dividers |
| `border-control` | #7D8798 | #717A8B | Fields and unchecked controls | Decoration |
| `primary` | #2159D8 | #82A8FF | Main action, checked state, progress | Decoration, status |
| `primary-subtle` | #EEF3FE | #1B2640 | Hover and selected tint | Disabled states |
| `focus` | #2159D8 | #82A8FF | Keyboard focus ring | Selection |
| `signal` | #C9641A | #FFBD89 | New or current marker | Text, warnings |
| `scrim` | #0419346B | #00040E99 | Behind an interrupting layer | Hover |
| `highlight` | #FFDE99 | #FFDE99 | Matched or referenced text | Emphasis, warnings |
| `selection` | #F9C898 | #F9C898 | Native text selection | Anything else |

### Status

| Severity | Use when | Example of the meaning |
|---|---|---|
| **Info** | Neutral news, no action needed | Something started, a tip |
| **Success** | The outcome is what the person asked for | Saved, finished, complete |
| **Warning** | It works, but needs attention soon | Near a limit, partly complete |
| **Danger** | It failed, is invalid, or destroys something | Error, missing, delete |

Each severity has four roles: `-bg`, `-text`, `-border` and `-indicator`. Text and icons use `-text`. The indicator is for dots and bars, never carries text, and always sits beside a label. If several severities apply, lead with the highest.

### Category hues

`category-*` tells kinds of things apart, in small tiles, legends and charts. A hue never implies good or bad. Assign each kind one hue and keep it everywhere. Always show the name too.

### Contrast

Measured against WCAG 2.2 AA: 4.5:1 for text, 3:1 for control edges and focus rings.

| Pair | Light | Dark |
|---|---|---|
| `on-surface` on `surface` | 16.7:1 | 15.3:1 |
| `on-surface` on `canvas` | 15.7:1 | 16.6:1 |
| `on-surface-secondary` on `surface` | 7.1:1 | 7.0:1 |
| `on-surface-secondary` on `surface-muted` | 6.3:1 | 6.4:1 |
| `on-surface-tertiary` on `surface` | 5.4:1 | 5.7:1 |
| `on-surface-tertiary` on `canvas` | 5.0:1 | 6.2:1 |
| `on-surface-tertiary` on `surface-selected` | 4.8:1 | 4.9:1 |
| `link` on `surface` | 6.0:1 | 7.6:1 |
| `on-primary` on `primary` | 6.0:1 | 8.3:1 |
| `on-primary` on `primary-hover` | 7.6:1 | 11.0:1 |
| `on-primary-subtle` on `primary-subtle` | 5.4:1 | 8.5:1 |
| `on-surface-inverse` on `surface-inverse` | 16.7:1 | 14.2:1 |
| `info-text` on `info-bg` | 5.7:1 | 8.8:1 |
| `success-text` on `success-bg` | 4.9:1 | 8.7:1 |
| `warning-text` on `warning-bg` | 4.8:1 | 9.2:1 |
| `danger-text` on `danger-bg` | 5.6:1 | 7.8:1 |
| `danger-text` on `surface` | 6.6:1 | 9.5:1 |
| `border-control` on `surface` | 3.6:1 | 4.1:1 |
| `focus` on `canvas` | 5.7:1 | 8.3:1 |
| `signal` on `surface` | 3.9:1 | 10.9:1 |
| `on-danger-fill` on `danger-fill` | 6.6:1 | same |
| `on-highlight` on `highlight` | 12.8:1 | same |
| `on-toast-secondary` on `toast` | 10.9:1 | same |
| `on-toast-link` on `toast` | 9.0:1 | same |

`border-subtle` and `border-strong` are quiet edges. They fall below 3:1 on purpose, so never make them the only sign that something is a field or a control.

### Light and dark

- Both modes are first-class. Follow the system setting until the person chooses.
- Dark mode is neutral charcoal, not navy. Depth comes from lighter surfaces and thin edges.
- In dark mode `primary` becomes a light blue with dark text on it. Never put white text on it.
- `danger-fill`, `highlight` and `toast` keep the same values in both modes.
- People's own content, such as images and documents, is never recolored or inverted.

## Typography

**Family:** Manrope, variable, weights 200–800. **Fallback:** `ui-sans-serif, system-ui, -apple-system, "Segoe UI", Arial, sans-serif`. **Code and identifiers only:** `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`.

Weights sit between the usual steps (490, 520, 650). Use them exactly. Large type is light and tight; small type is heavier and looser.

| Token | Size / line | Weight | Tracking | Role in the hierarchy |
|---|---|---|---|---|
| `display-xl` | 78px / 1.08 | 490 | −0.058em | The single loudest statement |
| `display-lg` | 64px / 1.08 | 480 | −0.058em | Major expressive heading |
| `display-md` | 48px / 1.1 | 520 | −0.05em | Expressive heading, or one number that matters most |
| `headline-lg` | 34px / 1.18 | 520 | −0.045em | Top heading, functional register |
| `headline-md` | 24px / 1.25 | 560 | −0.035em | Second-level heading |
| `title-lg` | 18px / 1.34 | 650 | −0.03em | Heading of a prominent group |
| `title-md` | 16px / 1.5 | 650 | −0.015em | Heading of a group |
| `title-sm` | 14px / 1.43 | 600 | −0.015em | Name of a single item |
| `lead` | 20px / 1.52 | 500 | −0.025em | Introductory text |
| `body-md` | 14px / 1.52 | 500 | −0.018em | Default text |
| `body-sm` | 13px / 1.4 | 500 | −0.01em | Dense or supporting text |
| `label-lg` | 15px / 1.15 | 600 | −0.027em | Large controls |
| `label-md` | 13px / 1.54 | 650 | −0.02em | Controls and field labels |
| `label-sm` | 12.5px / 1.6 | 650 | 0 | Labels over data |
| `caption` | 12px / 1.34 | 500 | 0 | Metadata and help |
| `overline` | 11px / 1.45 | 700 | 0.09em | Short category label, uppercase |

- **Fluid sizes:** display and lead sizes scale with the space available, using `clamp()`. Minimums: `display-xl` 42px, `display-lg` 40px, `display-md` 34px, `headline-lg` 28px, `lead` 16px. All other sizes are fixed.
- **Skip a step** when two levels must be told apart at a glance. Neighboring steps are for close relatives.
- **Reading width:** running text stays within 670px (`spacing.measure`), about 70 characters.
- **Wrapping:** `text-wrap: balance` for headings, `pretty` for paragraphs.
- **Numbers that are compared** use tabular figures with tracking 0.
- **Sentence case** everywhere. Only `overline` is uppercase, and only through CSS.

## Layout & Spacing

Spacing follows a **4px** base. These rules describe distance between related things, not where things go.

| Relationship | Step |
|---|---|
| Parts of one element (icon and label, dot and text) | 6–8 |
| Siblings in a group | 8–12 |
| Separate groups, or padding inside a container | 16–24 |
| Distinct topics | 32–48 |
| Distinct ideas, expressive register | 64–96 |

- Pick the smallest step that separates two groups clearly. Go up a step for the next level.
- Space inside a group is always smaller than the space around it.
- 2 is only for hairline gaps between tightly packed controls.
- Things that relate share an edge or a baseline.

**Adapting to width.** Breakpoints, columns and widths belong to the product. Whatever they are:

- Content reflows without sideways page scrolling at 320px wide and at 200% zoom. Wide data may scroll inside its own container.
- Nothing needed to finish a task disappears on small screens.
- On touch, every target is at least 44×44px, even if it looks smaller, with 8px between targets.
- Anything revealed on hover is always visible where hover does not exist.
- Fields use 16px text on phones, so the browser does not zoom in.

## Elevation & Depth

Tone first, edge second, shadow last.

| Level | Light | Dark | For |
|---|---|---|---|
| Flat | 1px `border-subtle` | 1px `border-subtle` | Repeated or nested items |
| Raised | `0 1px 2px #1018280A, 0 6px 18px -8px #2159D81F` | `0 1px 2px #0000004D, 0 8px 22px -10px #00000080` | A container that stands alone |
| Lifted | `0 2px 4px #1018280D, 0 12px 26px -10px #2159D838` | `0 2px 6px #00000059, 0 14px 30px -12px #00000099` | Hover on a clickable container, dragging |
| Floating | `0 1px 2px #111E340F, 0 8px 24px -4px #111E3429` | `0 0 0 1px #E6EDFF14, 0 10px 28px -6px #0000008C` | Temporary layers tied to a trigger |
| Overlay | `0 3px 8px #112F640D, 0 24px 64px -12px #10234447` | `0 0 0 1px #E6EDFF14, 0 24px 64px -12px #000000A6` | Layers that interrupt |

- Layer order, low to high: content, sticky content, overlay with its scrim, floating layer, tooltip, notification.
- Never nest two raised containers. Use space or a divider inside instead.
- Never combine `border-strong` with a floating or overlay shadow.
- Surfaces are solid. Avoid gradients, glow and glass behind anything people read or operate.

## Shapes

| Radius | Value | For |
|---|---|---|
| `xs` | 4px | Checkbox, highlight, skeleton, keyboard key |
| `sm` | 6px | Badge, tooltip |
| `md` | 8px | Menu item, small tile |
| `lg` | 12px | Field, selectable item, floating layer, alert, toast |
| `xl` | 16px | Card, dialog |
| `2xl` | 24px | Large expressive container |
| `full` | 999px | Button, icon button, chip, tab, search field, switch, avatar, progress |

Radius grows with size. For nested corners, inner radius = outer radius − padding, never below `xs`.

### Iconography

- Lucide outline icons, stroke 1.75, round caps and joins. Use 1.85 on filled controls.
- 14px in small controls, 16px by default, 18–20px when the icon leads.
- An icon takes the color of its label. It goes before the label; arrows that show direction go after.
- Use one icon per meaning across the product. If the meaning is not obvious, add a label.

### Imagery

Images show something real or explain something. Text over an image needs a solid or dark overlay that keeps 4.5:1 at the image's lightest point. Never put essential information only in an image.

## Motion

Fast start, gentle settle: `cubic-bezier(0.2, 0.7, 0.15, 1)`.

| Token | Duration | For |
|---|---|---|
| `press` | 100ms | Press and row hover |
| `state-change` | 150ms | Hover, focus, color, selection |
| `enter-small` | 200ms | Small layers: fade and 4–8px of travel |
| `enter-large` | 300ms | Large layers: fade and 8–24px of travel; progress changes |
| `exit` | 150ms | Anything leaving |
| `theme-change` | 220ms | Colors when switching light and dark |
| `emphasis` | 720ms | One flash on the item a person was taken to |
| `reveal` | 850ms | Expressive register only |

- Animate `transform`, `opacity` and color. Progress may animate its width.
- Motion explains a change. Content being read, sorted or filtered does not move for show.
- Only spinners, skeletons and live progress may loop.
- With `prefers-reduced-motion`, changes are instant and skeletons stop pulsing. Spinners keep turning.

## Voice

Plain, exact and calm. Short sentences, no exclamation marks, no blame, no filler such as "Oops".

- **Buttons:** verb first, naming the outcome: "Save changes". Never "OK", "Submit" or "Yes". An ellipsis means more input follows.
- **One word per concept.** "Remove" means it still exists elsewhere, "delete" means it is gone.
- **Running and finished:** "Save changes" → "Saving…" → "Changes saved".

| Message | Formula | Example |
|---|---|---|
| Success | Outcome | "Changes saved" |
| Warning | Problem + effect + action | "You’ve used 90% of your limit. New items may be blocked. Raise the limit." |
| Error | What failed + state of the data + way out | "Couldn’t save. Your edits are still here. Try again." |
| Empty | What belongs here + how to start | "No items yet. Items you add appear here." |
| No results | What did not match + how to widen | "No items match. Try a different search." |
| Confirm delete | Question naming the object + what is lost | "Delete “Name”? You can’t undo this." |

Dates, numbers and currency follow the reader's locale. Use one format per product, group thousands, and keep units next to their value.

## Components

These are ingredients. Each entry covers look, states and behavior. Use only what the brief needs. Listing a component here is not a suggestion to include it.

**States shared by every interactive component**

| State | Treatment |
|---|---|
| Hover | One tonal step, `state-change`, no movement of surrounding content |
| Pressed | The next tonal step, `press` |
| Focus | 2px `focus` ring, 2px offset, keyboard only |
| Selected | `surface-selected` with `on-primary-subtle`, plus a weight, icon or outline change |
| Disabled | 45% opacity, no hover; the reason is stated nearby |
| Loading | A spinner replaces the icon, width stays fixed, `aria-busy="true"` |

### Button

Pill, `label-md`. Sizes: 28, 32, **36**, 44 and 52px.

| Variant | Look | Hover | For |
|---|---|---|---|
| Primary | `primary` fill, `on-primary` text | `primary-hover` | The main action of a decision |
| Secondary | `surface`, 1px `border-strong`, `on-surface` | `primary-subtle` | The default |
| Ghost | No fill, `on-surface-secondary` | `primary-subtle`, `on-primary-subtle` | Low emphasis |
| Danger | `danger-fill`, `on-danger-fill` | `danger-fill-hover` | Confirming something destructive |
| Danger ghost | No fill, `danger-text` | `danger-bg` | Starting something destructive |
| Link | `link` text, no padding | Underline | An action inside text |

A button performs an action; a link goes somewhere. Never color a button to show success or warning.

### Icon button

Round, sizes 24, 28, 32 and 40px. `on-surface-secondary`, hover `surface-hover`, on state `surface-muted`. Needs an `aria-label` and a tooltip with the same words.

### Field

Text, multi-line and select fields are 40px high, radius `lg`, 1px `border-control` on `surface`. Search fields use the same style as a pill.

- Hover: `border-control-hover`. Focus: `focus` border with a 3px halo of `focus` at 18%.
- Error: `danger-text` border with a message that says what is expected. Never a red border alone.
- Read-only: `canvas` fill with normal text.
- Every field has a visible label. A placeholder is an example, not a label.
- Help and error text are `caption` and linked with `aria-describedby`.

### Checkbox, radio, switch

16px checkbox (`xs`) and radio (round), 32×18px switch. On: `primary` with an `on-primary` mark. Off: `border-control` edge, or a `border-control` track for the switch. A switch applies immediately; a checkbox waits to be saved.

### Chip, tab and segmented control

Pills with `label-md`.

- **Chip:** toggles a condition. Off: `surface` with a 1px `border-subtle` edge. On: `surface-inverse` with `on-surface-inverse`.
- **Tab:** changes which view of one thing is shown. Selected: `primary-subtle`, `on-primary-subtle` and a 1px `primary` edge.
- **Segmented control:** picks one of a few modes in a shared track. Selected: `primary-subtle` and `on-primary-subtle`.

### Selectable item

A choice in a set, such as a destination or an option. Radius `lg`, `body-md`, at least 40px high. Rest: `on-surface-secondary`. Hover: `surface-hover`. Current: `surface-selected`, `on-primary-subtle`, heavier weight, and `aria-current` or `aria-selected`.

### Badge, tag and count

- **Badge:** status in words. 20–22px, radius `sm`, `caption` at 600, status `-bg` and `-text`, optional 6px dot or icon.
- **Tag:** a neutral property. `surface-muted` and `on-surface-secondary`.
- **Count:** a round tabular number. `surface-muted`, or `primary` when it needs attention.
- **Signal dot:** 6–10px in `signal`, meaning new or current. Give it an accessible name.

### Avatar and identity tile

- **Avatar:** round, `primary` fill with `on-primary` initials, or a photo. Sizes 24, 36 and 56px.
- **Identity tile:** radius `md`, a white icon on a `category-*` hue. Decorative: the name is always written beside it.

### Card

`surface`, 1px `border-subtle`, radius `xl`, raised, 16–24px padding. If the whole card is clickable, hover adds `border-strong` and the lifted shadow. Use a card only when an edge helps; space alone is often enough.

### Table and list

- Header text is `label-sm` in `on-surface-secondary`. Cells are `body-sm`, with the identifying text in `title-sm`.
- Rows are 40px when compact and 56–64px when comfortable, separated by 1px `border-subtle`. No zebra stripes or vertical lines.
- Hover `surface-row-hover`, selected `surface-selected`.
- Numbers align right and use tabular figures. Status is a badge, never a row color.
- Long text truncates with the full value available. Numbers and status never truncate.

### Alert

Stays until resolved or dismissed. Radius `lg`, status `-bg` and `-border`, icon in `-text`, body in `on-surface`. Keep it next to what it describes.

### Toast

Confirms something briefly. `toast` surface, radius `lg`, overlay depth, `body-sm`. Leaves after 5 seconds, or 8 with an action; hover and focus pause it. Never use a toast for an error that needs a decision.

### Progress, spinner, skeleton

- **Progress bar:** 6px, `surface-muted` track, `primary` fill, always with a text value. Near a limit it uses `warning-indicator`, over it `danger-indicator`.
- **Spinner:** 16px, `primary-subtle` ring with a `primary` arc. For short waits of unknown length.
- **Skeleton:** `surface-muted`, radius `xs`, in the shape of the content it stands for.

### Empty state

Says what belongs here and how to begin. `title-sm`, one `body-sm` sentence, at most one primary action. An optional icon sits in a `surface-muted` tile.

### Dialog

Interrupts for one decision or a short task. `surface`, radius `xl`, overlay depth, `scrim` behind, 20–24px padding. Sized by its content.

- Focus moves in, stays in, and returns to the trigger. Escape closes it, except while work is running.
- A dialog never opens another dialog.

### Menu and popover

`surface`, 1px `border-subtle`, radius `lg`, floating depth, 4px padding. Items are 32px, radius `md`, `body-sm`, hover `surface-hover`. A destructive item uses `danger-text` and is set apart from the rest. Escape or an outside click closes it.

### Tooltip

`surface-inverse`, `on-surface-inverse`, `caption`, radius `sm`. Appears on hover after about 400ms and on keyboard focus at once. Names or explains; never holds essential information or controls.

### Highlight

`highlight` with `on-highlight`, radius `xs`. Marks matched or referenced text only, never general emphasis.

## Behavior

Behavior is the same wherever a component is used.

**Work that takes time**

1. The control shows a verb with "…" and cannot be triggered twice.
2. Under 300ms, show nothing extra. After that use a skeleton if the shape is known, or a spinner if not. Use a progress bar when the total is known.
3. Say the result close to what changed. On failure, keep the data and offer "Try again".
4. Refreshing keeps the old content visible until the new content is ready.

**Choosing feedback**

| The message is… | Use |
|---|---|
| About one value | Text with that field |
| About one item | Badge on the item |
| About a group, and needs to stay | Alert |
| A brief confirmation | Toast |
| A decision that blocks everything else | Dialog |

**Input.** Validate when a person leaves a field, then clear the error as soon as it is fixed. On submit, move focus to the first problem. Never erase what someone typed. Warn before unsaved work is lost.

**Destructive actions.** Prefer undo. If there is none, confirm with the object's name, what is lost and what stays. The confirming button repeats the verb. For the most serious cases, ask the person to type the name.

## Accessibility

- WCAG 2.2 AA in both modes.
- Everything works by keyboard, in reading order. Arrow keys move inside a composite control. Escape closes the top layer.
- Focus is always visible. Over a dark image, use a ring in `highlight`.
- Use native elements first, then ARIA. Every control has a name; decorative icons are hidden from assistive technology.
- Announce results politely and errors assertively, once each.
- Links inside text are recognizable without color.
- Nothing flashes more than three times a second.

## Do's and Don'ts

- **Do** use roles and tokens. **Don't** invent a hex, radius or size.
- **Do** let content and task shape the arrangement. **Don't** treat this file as a template.
- **Do** keep one primary action per decision. **Don't** compete with a second blue button.
- **Do** keep surfaces neutral and solid. **Don't** use color, gradients or glow as decoration.
- **Do** pair status with words. **Don't** color text or rows to imply status.
- **Do** keep `highlight` for marked text and `signal` for position. **Don't** use either for emphasis.
- **Do** separate with space first. **Don't** put a box around everything.
- **Do** check both modes. **Don't** put white text on the dark-mode `primary`.

## Agent Prompt Guide

1. **Take structure from the brief.** Work out regions, order, widths and features from the request and its content. This file has no opinion on them. If the brief is silent, choose what suits the task and state the choice.
2. **Take style from here.** Color, type, spacing, radius, depth, motion, states and wording come from the tokens. If a value is missing, use the nearest step and say so.
3. **Pick the register** (functional or expressive).
4. **Use only the components the task needs.**
5. **Check:** one primary per decision, no color-only meaning, visible focus, 44px touch targets, both modes, 320px width and 200% zoom.

Reusable prompt: "Use DESIGN.md for the visual language only. Structure, content and features come from this brief: …"
