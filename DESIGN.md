---
name: Kleio Web
description: Seamless borderless dark Velvet Stage product showcase for Kleio on Windows 10 & 11.
colors:
  stage: "#09070B"
  deck: "#141018"
  pill: "#1E1924"
  ivory: "#FAF6F3"
  pearl: "#F5EFF3"
  mist: "#ABA1B0"
  berry: "#A33556"
  berry-bright: "#BA4065"
  rose: "#F2A8BC"
  gold: "#E6BC8A"
typography:
  display:
    fontFamily: "Sora, system-ui, -apple-system, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 700
    lineHeight: 1.03
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Sora, system-ui, -apple-system, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Sora, system-ui, -apple-system, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  body:
    fontFamily: "IBM Plex Sans, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.02em"
  micro:
    fontFamily: "IBM Plex Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.6875rem"
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: "0.04em"
rounded:
  md: "16px"
  lg: "24px"
  pill: "9999px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  section: "112px"
components:
  button-primary:
    backgroundColor: "{colors.berry}"
    textColor: "{colors.pearl}"
    rounded: "{rounded.pill}"
    padding: "16px 28px"
  button-secondary:
    backgroundColor: "{colors.deck}"
    textColor: "{colors.pearl}"
    rounded: "{rounded.pill}"
    padding: "16px 24px"
  chip-active:
    backgroundColor: "{colors.berry}"
    textColor: "{colors.pearl}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
  chip-idle:
    backgroundColor: "{colors.pill}"
    textColor: "{colors.pearl}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
  panel:
    backgroundColor: "{colors.deck}"
    textColor: "{colors.pearl}"
    rounded: "{rounded.lg}"
    padding: "28px"
---

# Design System: Kleio Web

## Overview

**Creative North Star: "Cinematic Vinyl Horizon"**

Kleio Web unfolds as a borderless, scroll-choreographed dark audio showcase anchored by a floating smart-morphing dock navbar (`FloatingNav`) with active-section tracking and a live scroll progress trace. Deep midnight velvet (`#09070B`), specular floating decks (`#141018`), Warm Champagne Ivory (`#FAF6F3`) primary actions, and a dual Velvet Plum + Twilight Gold horizon glow frame Kleio's real Now Playing window in a scroll-driven 3D perspective reveal (`rotateX(6deg) -> 0deg`) with orbiting Dynamic Island, Audio Engine, and Discord Rich Presence elements, followed by staggered `<Reveal>` entrances on every section below.

**Key Characteristics:**
- Completely borderless tonal hierarchy (`#09070B` stage -> `#141018` specular floating decks -> `#1E1924` interactive pills) with zero wireframe grid lines
- Original Kleio interactive-preview architecture (`Hero 3D Stage -> 6 Interactive Feature Mini-UI Previews -> Full-Width 3-Tab Studio Workbench -> Full-Window 6-Theme Gallery -> Windows Download & SmartScreen -> Calm 4/8 FAQ -> Vinyl Horizon Finale`)
- Warm Champagne Ivory (`#FAF6F3`) primary actions paired with Kleio Berry-Plum (`#A33556`), Soft Rose (`#F2A8BC`), and Twilight Gold (`#E6BC8A`) horizon accents
- Scroll-choreographed 3D perspective hero stage (`rotateX(6deg) -> 0deg`) and staggered `<Reveal>` entrances across every band below

## Colors

Smooth dark-velvet tonal surfaces replace structural borders, anchored by Kleio Berry-Plum primary actions, Soft Rose live accents, and warm Amber Soft streak highlights.

### Primary
- **Kleio Berry-Plum** (primary Windows download pills & active controls): Luminous plum fill with pure white text and soft ambient elevation shadow.
- **Bright Berry** (primary hover state): Elevated plum luminance on interaction.
- **Soft Rose** (hero accent line, waveforms, active lyrics, interactive labels): High-contrast rose accent (>9.5:1 on Stage).
- **Amber Soft** (Listening Streak badge): Warm muted gold strictly for streak badges.

### Neutral
- **Velvet Stage** (page ground): Seamless deep acoustic obsidian (`#0A090C`).
- **Floating Deck** (cards, workbenches, FAQ tiles, nav capsule): Soft lifted tonal surface (`#141218`) eliminating the need for visible borders.
- **Control Pill** (idle switches & nested wells): Smooth tertiary tonal fill (`#1E1B24`).
- **Stage Pearl** (primary ink): Crisp near-white (`#F6F3F6`, >17:1 on Stage).
- **Velvet Mist** (secondary ink): Soft readable lilac-gray (`#ABA3B0`, >7.5:1 on Stage).

### Named Rules
**The Zero-Wireframe Rule.** Never divide the layout with visible full-bleed horizontal or vertical border lines; convey every grouping strictly through tonal surface contrast (`stage` vs `deck` vs `pill`), generous spacing, and soft shadow depth.

## Typography

**Display Font:** Sora (fallback: system-ui, -apple-system, sans-serif)
**Body Font:** IBM Plex Sans (fallback: system-ui, -apple-system, sans-serif)
**Label/Mono Font:** IBM Plex Mono (fallback: ui-monospace, SFMono-Regular, monospace)

**Character:** Fluid, modern, and confident—Sora lends sculptural punch to full-width display statements, IBM Plex Sans keeps Indonesian and English explanations calm and legible, and IBM Plex Mono grounds technical release metadata.

### Hierarchy
- **Display** (700, `2.95rem`–`4.5rem`, `1.03` line-height, `-0.04em` tracking): Hero 3-line display `<h1>`.
- **Headline** (600, `1.875rem`–`2.25rem`, `1.15` line-height, `-0.03em` tracking): Major section `<h2>` headings.
- **Title** (600, `1.5rem`, `1.25` line-height, `-0.02em` tracking): Workbench & feature `<h3>` headings.
- **Body** (400, `0.875rem`–`1.0625rem`, `1.6` line-height): Descriptions, comparisons, and FAQ answers.
- **Label / Micro** (400–500, `0.6875rem`–`0.75rem`, `0.02em`–`0.04em` tracking): Version tags, waveform selectors, and timestamps.

## Layout

Full-width edge-to-edge canvas (`w-full px-5 sm:px-10 lg:px-16`) flowing vertically without section divider lines, structured in Riff's alternating editorial rhythm on Kleio's dark Cinematic Vinyl Horizon canvas:
1. **Cinematic Vinyl Horizon Hero** — centered 2-line display `<h1>`, Warm Ivory download CTA, and scroll-driven 3D Now Playing stage with orbiting Dynamic Island, Audio Engine, and Discord RPC cards.
2. **Right-Bleed Theme Split (`ThemeSplitBand`)** — `"Sesuaikan gayamu."` / `"Make it yours."` with 6 circular palette swatches + Dark/Light toggle driving a right-bleeding live Kleio preview.
3. **Left-Bleed Studio Split (`AudioIslandSplitBand`)** — zig-zag left-bleeding interactive studio switching live Dynamic Island 6×6, 2-Stage Karaoke & DSP (`0.50x–2.00x`, Pitch Lock, 5-Band EQ), and Easy Lyrics romanization.
4. **Asymmetric Bento Feature Mosaic (`BentoFeaturesSection`)** — `8/4`, `8/4`, `4/8` borderless decks with one Velvet Plum contrast card (`File lokal & offline`), dramatic `67 MB` Native Windows 11 tile, and `GRATIS SELAMANYA` tile.
5. **Dedicated Windows Download & SmartScreen + Calm `4/8` FAQ (`DownloadFaqBand`)** — live GitHub Releases `.exe` download card, zero-dependency breakdown, 3-step SmartScreen transparency guide, and collapsible FAQ.
6. **Press Play Closing Band (`"Tekan putar."` / `"Press play."`)** — monumental closing CTA beside an interactive live waveform playback deck, followed by a quiet minimal footer.

## Elevation & Depth

Soft tonal contrast (`#09070B` -> `#141018` -> `#1E1924`) plus subtle top specular highlights (`inset 0 1px 0 rgba(255,255,255,0.08)`) handle everyday hierarchy, while deep soft ambient drop shadows (`0 50px 130px -28px rgba(0,0,0,0.95)`) lift the 3D hero Now Playing stage, floating Dynamic Island, and overlapping status cards into crisp spatial depth.

## Shapes

Generous organic radii (`rounded-full` pills for buttons, swatches, tabs, nav bar, and switches; `rounded-2xl` / `rounded-3xl` for floating decks, Bento cards, and software showcases) reinforce the borderless seamless character.

## Components

### Buttons & Navigation
- **Smart Scroll-Morphing Floating Nav (`FloatingNav`):** Borderless frosted top dock that morphs into a floating glass pill on scroll, tracks the active section via `IntersectionObserver`, and traces live scroll progress along its bottom rim.
- **Primary Button:** Full pill (`rounded-full`) in Warm Champagne Ivory (`#FAF6F3`) with Stage ink (`#09070B`) and crisp Windows mark.
- **Secondary Button:** Full pill in translucent Floating Deck (`#141018`) brightening to Control Pill (`#1E1924`) on hover.

### Signature Components
- **3D Scroll-Driven Hero Stage:** Frameless real Kleio Now Playing screenshot unfolding from `rotateX(6deg)` to `0deg` on scroll over a dual Velvet Plum + Twilight Gold horizon backlight, flanked by live Dynamic Island, Audio Engine, and Discord RPC cards.
- **Alternating Bleed Showcases & Bento Mosaic:** Right-bleed 6-swatch Theme Split, Left-bleed Dynamic Island / Karaoke & DSP / Easy Lyrics Studio Split, `8/4 + 8/4 + 4/8` Bento Grid, SmartScreen Download Band, and `"Tekan putar."` live waveform closer.

## Do's and Don'ts

### Do:
- **Do** separate all sections and cards strictly with tonal surfaces (`#0A090C` / `#141218` / `#1E1B24`), generous spacing, and ambient shadows—never harsh grid lines.
- **Do** self-host `Sora`, `IBM Plex Sans`, and `IBM Plex Mono` from `/fonts/`.
- **Do** preserve WCAG AA/AAA contrast, keyboard accessibility, `prefers-reduced-motion`, and live GitHub Releases fetching.

### Don't:
- **Don't** add wireframe borders, full-width horizontal divider rules, Riff laptop bezels, or Auvalys cream-paper templates.
- **Don't** fabricate download counts, GitHub stars, testimonials, or terminal installer commands.
- **Don't** include the personal-only GitHub Now Playing Widget.
