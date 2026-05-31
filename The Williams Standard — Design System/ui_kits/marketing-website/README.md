# UI Kit — Marketing Website

A high-fidelity, interactive recreation of The Williams Standard marketing site. Built with React + Babel (in-browser), styled entirely from the root design tokens (`../../colors_and_type.css`) and the seal brand assets (`../../assets/`).

> No production source existed for this brand, so this kit is an **original on-brand build** rather than an extraction. Treat it as the reference implementation of the marketing surface.

## Run it
Open `index.html`. It's a single scrolling homepage with a working **3-step booking modal** (Schedule an inspection → property → date → details → confirmed).

## Components
| File | Component(s) | Notes |
|---|---|---|
| `Icons.jsx` | `Icon` | Curated Lucide icons as inline SVG; `currentColor` stroke. |
| `Nav.jsx` | `Nav` | Sticky top nav; paper-blur + hairline border appear on scroll. |
| `Hero.jsx` | `Hero`, `ReportCover` | Split hero; the right "report cover" card showcases the product without a photo. |
| `MarketingSections.jsx` | `TrustStrip`, `Process`, `SystemsGrid`, `Testimonial`, `Pricing`, `CTABand`, `SectionHead` | The page body. `SystemsGrid` is the one dark (ink) section. |
| `Footer.jsx` | `Footer` | Ink-900 footer with link columns. |
| `BookingModal.jsx` | `BookingModal`, `Field` | Interactive multi-step scheduling flow. |
| `app.jsx` | `App` | Composes everything; owns booking modal state. |

## Conventions used
- **Buttons**: `.tws-btn-primary` (ink), `.tws-btn-brass`, `.tws-btn-secondary`, `.tws-btn-ghost` — defined in `index.html`.
- **Inputs**: `.tws-input` with brass focus ring.
- **Eyebrows**: `.tws-eyebrow` spaced small-caps in brass.
- One dark section max (the ink Systems grid) for rhythm; everything else on warm paper/surface.
- Imagery is intentionally avoided in favor of the product-document aesthetic; drop real property photography into hero/section slots when available.

## Reuse
Each component exports to `window`. To assemble a new page, load `Icons.jsx` first, then any components you need, then your own composition script — mirroring `index.html`'s script order.
