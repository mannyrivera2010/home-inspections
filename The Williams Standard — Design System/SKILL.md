---
name: williams-standard-design
description: Use this skill to generate well-branded interfaces and assets for The Williams Standard (a premium residential & commercial property inspection company), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, the seal logo, and UI kit components for prototyping.
user-invocable: true
---

# The Williams Standard — design skill

Read `README.md` first — it is the source of truth for brand context, voice, visual foundations, and iconography. Then explore the other files as needed:

- `colors_and_type.css` — all design tokens (color, type, spacing, radii, shadows, motion) + semantic element styles. Import or copy this into anything you build.
- `assets/` — the seal/hallmark logo, wordmark, app mark. Copy these out; never redraw them.
- `preview/` — small HTML cards specimen-ing the system (good reference for exact usage).
- `ui_kits/…` — React component recreations of the product surfaces, each with an interactive `index.html`: `marketing-website`, `field-app` (mobile), `report-viewer`, `client-portal` (homebuyer), `agency-portal` (brokerage teams, role-based access), and `automations`. Reuse the components; each exports to `window`.
- `reference/spectora-integration-context.md` — the Spectora API/automation doc supplied as the product analog (domain context only).

## How to work
- **Visual artifacts** (slides, mocks, throwaway prototypes): copy the assets and tokens out and produce self-contained static HTML files for the user to view.
- **Production code**: read the rules here and use the tokens/components as a reference to design natively in the target codebase.
- If invoked with no specific guidance, ask the user what they want to build, ask a few focused questions (surface, audience, scope, variations), then act as an expert brand designer who outputs HTML artifacts or production code as appropriate.

## Non-negotiables
- Ink navy + brass-on-warm-paper. Brass is a garnish, never a fill. One dark section max per layout.
- Spectral (serif display), Hanken Grotesk (UI/body), IBM Plex Mono (measurements & codes).
- The seal is the core motif. Small radii, hairline borders, soft low-spread shadows, restrained motion.
- Voice: calm authority, "you"/"we", sentence case, no emoji, no hype. Finding status words: Satisfactory / Monitor / Defect / Safety hazard.
- Icons: Lucide outline only, `currentColor`. Never emoji or hand-drawn SVG icons.

> Note: this system was built from a one-line brief with no supplied brand assets — it is a v1 proposal. If the user has real brand materials (logo, fonts, colors), prefer those and reconcile.
