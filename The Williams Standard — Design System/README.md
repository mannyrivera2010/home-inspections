# The Williams Standard — Design System

> Brand & design system for **The Williams Standard**, a premium residential & commercial **property inspection** company. This repository gives design agents (and humans) everything needed to produce on-brand interfaces, documents, and assets.

---

## 1. Company & product context

**The Williams Standard** performs thorough home inspections for homebuyers, sellers, and the real-estate agents who represent them. The brand promise is in the name: a *standard* — a trusted, repeatable, certified benchmark of quality. Every deliverable should feel like it carries a **seal of approval**: rigorous, precise, calm, and authoritative without being cold.

The operation runs on a **Spectora-style inspection platform** (the client named Spectora as the reference — see `reference/spectora-integration-context.md`). That shapes the product surfaces: external **scheduling/job creation**, an **inspector mobile app** for running the inspection in the field, a published **web report** (categorized defects, severity ratings, embedded photos, downloadable PDF) that is the client-facing deliverable, plus **payments/invoicing, signed agreements, and an automations engine**. We are *not* cloning Spectora's UI or brand — we use it only to understand the workflow domain and build an original, on-brand take.

The core deliverable to a client is the **inspection report** — a detailed, photo-rich document grading the condition of a property's systems (roof, structure, electrical, plumbing, HVAC, exterior). Inspectors capture findings in the field; clients receive a clear, navigable report and book through the brand's channels.

**Surfaces represented in this system**
- **Marketing website** — establishes trust, explains the process, drives bookings. (`ui_kits/marketing-website/`)
- **Inspector field app (mobile)** — the tool inspectors use on-site to run a checklist, capture photos, and grade findings. (`ui_kits/field-app/`)
- **Web report viewer** — the published, client-facing inspection report: systems, severity-graded findings, photos, summary, PDF/share. (`ui_kits/report-viewer/`)
- **Client portal** — the homebuyer's logged-in dashboard: upcoming inspections, reports, invoices, agreements. (`ui_kits/client-portal/`)
- **Agency team portal** — brokerage/team portal with **role-based access** (Managing Broker / Team Lead / Agent). (`ui_kits/agency-portal/`)
- **Automations builder** — Advanced Automations rule engine: Triggers → Conditions (AND/OR) → Actions/webhook. (`ui_kits/automations/`)

### Sources
> ⚠️ **No existing brand materials, codebase, Figma files, or decks were provided.** This system was created from scratch off a brief — "The Williams Standard, a home inspection company **like Spectora**." Everything here — name treatment, logo, palette, type — is an original proposal and should be treated as a **v1 starting point to react to**, not an extraction of an existing brand. If real assets exist, share them and this will be reconciled.
>
> **Reference provided:** Spectora (home-inspection platform) named as the product analog; a Spectora API/automation context doc is stored at `reference/spectora-integration-context.md`. Used for domain understanding only — visuals are original.

---

## 2. Content fundamentals (voice & copy)

The voice is **the trusted expert who explains plainly**. Confident, precise, reassuring. We sound like a seasoned inspector walking you through a home — never salesy, never alarmist.

| Trait | Guidance |
|---|---|
| **Person** | Address the reader as **"you"**; the company is **"we"**. ("We inspect every system so you know exactly what you're buying.") |
| **Casing** | Sentence case for headlines and UI. **Spaced UPPERCASE** reserved for small eyebrow labels and the seal ("CERTIFIED PROPERTY INSPECTION"). Never ALL-CAPS a full sentence. |
| **Tone** | Calm authority. Favor verbs of certainty: *inspect, verify, document, certify, confirm*. Avoid hype words (*amazing, revolutionary, game-changing*). |
| **Numbers & specifics** | Lean on concrete specifics — *"a 400-point inspection," "report in 24 hours," "11 systems."* Precision signals rigor. Set figures, codes, and measurements in **mono**. |
| **Findings language** | Neutral and factual, never dramatic. "Active leak at water heater fitting" — not "Disaster waiting to happen." Status words: **Satisfactory / Monitor / Defect / Safety hazard**. |
| **Emoji** | **None.** The brand is a certification mark; emoji undercut it. |
| **Sentence length** | Short, declarative. One idea per sentence. |

**Voice examples**
- Hero: *"Know exactly what you're buying."*
- Subhead: *"A meticulous, 400-point inspection of every major system — documented, photographed, and certified to The Williams Standard."*
- CTA: *"Schedule an inspection"* (not "Get started," not "Book now!")
- Reassurance: *"Every report is reviewed by a licensed inspector before it reaches you."*
- Field-app finding: *"Roof · Asphalt shingles · Monitor — granule loss consistent with age; budget for replacement in 3–5 years."*

---

## 3. Visual foundations

The whole system is built on one motif: **the certified seal on a warm paper document**. Think engraved certificate, surveyor's stamp, hallmark — disciplined, hairline-ruled, never flashy.

### Color
- **Ink navy (`--ink-800` #102A3C)** is the primary brand color: headers, primary buttons, dark sections, the logo. Conveys authority and trust.
- **Brass (`--brass-500` #A8803A)** is the singular accent — the "standard." Used sparingly: the seal, thin rules, eyebrow labels, key emphasis, focus rings. Brass is a *garnish*, never a fill for large areas.
- **Warm paper neutrals** (`--paper` #F7F3EC, `--surface` #FFFFFF) form the canvas. The background is warm off-white, not pure white — it reads as paper/document.
- **Semantic status** colors map to inspection findings: **pass** (green), **caution/monitor** (amber), **defect** (red), **info** (steel blue). Each has a tint background + border for badges and callouts.
- Imagery skews **warm and natural** — daylight photographs of homes, rooflines, building details. No heavy filters; light grain acceptable. Avoid cool/blue-tinted stock.

### Type
- **Spectral** (serif) — display & headlines. Refined, editorial, trustworthy; carries the "document/certificate" feeling. Used at 600 weight for headings, occasionally *italic 400* for pull-quotes and leads.
- **Hanken Grotesk** (sans) — all UI and body. Clean, neutral, legible at small sizes.
- **IBM Plex Mono** — measurements, report codes, point counts, addresses, timestamps. Reinforces precision.
- Scale is a 1.25 major third from a 16px base (see `colors_and_type.css`). Headlines use tight tracking; eyebrow labels use wide `0.18em` tracking + uppercase.

### Spacing & layout
- 4px base spacing scale. Generous whitespace — the brand breathes; it never feels crowded.
- Marketing layouts use a centered max-width (~1200px) with wide margins. Content is **left-aligned and orderly**, like a well-set document; avoid center-aligned body text.
- Fixed elements: a slim top nav on marketing; a bottom tab bar + sticky header in the field app.

### Borders, cards, elevation
- **Hairline borders** (`--line` #E3DCCD, 1px) do most of the structural work — this is a "ruled paper" system. Double-rule (border + inset line) used on premium/certificate moments.
- **Corner radii are small** (`--radius-md` 8px for cards, 4px for inputs/badges). The brand is precise and engraved, not pillowy. Pills (999px) only for status chips and small tags.
- **Cards**: white surface, 1px `--line` border, `--radius-md`, `--shadow-sm`. Elevation is *subtle* — soft, low-spread shadows that read as paper lifting off paper, never dramatic drop shadows.
- **Shadows**: `--shadow-xs → lg`, all low-alpha navy. Reserve `--shadow-lg` for modals/popovers.

### Motion
- Restrained and quick. `--dur-base` 200ms with `--ease-standard`. **Fades and short slides**, no bounces, no springy overshoot. The brand is composed.
- Hover: links/buttons darken one ink step or shift background to a faint tint; brass underline grows on text links. **Press**: subtle scale-down (0.98) + slightly darker. Never colored glows.

### Transparency & blur
- Used sparingly: a translucent ink scrim over hero photography (a top-down "protection gradient" for legible white text), and a subtle paper-tinted blur on the sticky nav once scrolled. No glassmorphism elsewhere.

### Focus & accessibility
- Focus uses `--ring-brass` (3px brass glow). Body text meets AA on paper; white text on ink/photo always sits over a scrim.

---

## 4. Iconography

> ⚠️ **No brand icon set was provided.** The system specifies **[Lucide](https://lucide.dev)** (linked via CDN) as the icon library — a clean, consistent **outline** set whose ~2px stroke, rounded joins, and restrained geometry suit a precise, professional brand. This is a **substitution**; flag if a different set is expected.

- **Style**: line/outline icons only, ~1.75–2px stroke, `currentColor` so they inherit ink or brass. Never filled/duotone, never multicolor.
- **Usage**: functional, sparse. Icons clarify (system categories: roof, electrical, plumbing, HVAC; UI actions: camera, check, calendar, map-pin) — they are not decoration.
- **Sizing**: 16/20/24px on a 4px grid; 24px hit area minimum, 44px touch targets in the field app.
- **No emoji. No unicode-glyph icons.** Status is shown with a colored dot/badge + a Lucide glyph (check-circle, alert-triangle, x-octagon, info), never an emoji.
- **The seal** (`assets/seal.svg`) is the one ornamental mark and is treated as a brand element, not an icon.

CDN: `https://unpkg.com/lucide@latest` (or `lucide-static` for inline SVGs).

---

## 5. Index — what's in this system

| Path | What it is |
|---|---|
| `README.md` | This file — context, voice, visual foundations, iconography, index. |
| `SKILL.md` | Agent-Skill manifest so this system works as a downloadable Claude skill. |
| `colors_and_type.css` | **Source of truth** for all design tokens — color, type, spacing, radii, shadows, motion — plus semantic element styles. Import this everywhere. |
| `assets/seal.svg` | The certified seal / hallmark — primary brand mark. |
| `assets/logo-lockup.svg` | Horizontal logo: seal + wordmark. |
| `assets/wordmark.svg` | Wordmark only (stacked). |
| `assets/logo-mark.svg` | Square app/favicon mark (WS monogram). |
| `preview/` | Small HTML cards rendering the system for the Design System tab. |
| `ui_kits/marketing-website/` | Hi-fi recreation of the marketing site (components + interactive `index.html`). |
| `ui_kits/field-app/` | Hi-fi recreation of the inspector field app, mobile (components + interactive `index.html`). |
| `ui_kits/report-viewer/` | Hi-fi client-facing **web inspection report** — systems nav, severity-graded findings, photos, summary, PDF/share. |
| `ui_kits/client-portal/` | Homebuyer **client portal** — inspections, reports, invoices (pay), agreements (sign). |
| `ui_kits/agency-portal/` | Brokerage **team portal with role-based access** — Managing Broker / Team Lead / Agent, live role switcher. |
| `ui_kits/automations/` | **Automations builder** — Triggers → Conditions (AND/OR) → Actions/webhook. |
| `reference/spectora-integration-context.md` | Domain context: the Spectora API/automation doc the client supplied as the product analog. |

**Fonts:** loaded from Google Fonts via `@import` in `colors_and_type.css` (Spectral, Hanken Grotesk, IBM Plex Mono). No local font files are bundled; swap in licensed brand fonts here if/when they exist.
