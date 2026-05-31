# UI Kit — Web Report Viewer

The client-facing, published **inspection report** — the centerpiece deliverable of a Spectora-style home-inspection platform (the analog named in the brief; see `../../reference/spectora-integration-context.md`). Built with React + Babel, the root design tokens, and the seal brand assets.

> No production source existed for this brand, so this kit is an **original on-brand build** — not a clone of Spectora's report UI. It uses Spectora only to understand the report's data shape (categorized systems, severity-graded findings, embedded media, PDF/share).

## Run it
Open `index.html`. A full-height app: ink **systems sidebar** (left) + scrollable report (right).

Working interactions:
- **Sidebar navigation** — click a system to smooth-scroll to its section; the active system highlights as you scroll. Each system shows a severity dot (worst finding).
- **Severity filter** — tap a summary tile (Safety / Defect / Monitor / Informational) to filter findings to that severity; tap again to clear.
- **Repair list** — tap **Flag** on any finding to add it to the repair list; a floating bar tallies the count and the top-bar badge updates ("Build repair request").
- **Photo lightbox** — click a finding photo tile to open the viewer.

## Components (`ReportComponents.jsx`)
| Component | Role |
|---|---|
| `SEV`, `SEV_ORDER`, `SevBadge` | Severity model (hazard / defect / monitor / info / pass) + badge. |
| `Sidebar` | Ink systems nav with meta + severity dots. |
| `TopBar` | Repair-list / Share / Download PDF actions. |
| `CoverBand` | Report cover: address, photo, meta (report no., date, inspector, weather). |
| `SummaryGrid` | Severity tallies; doubles as the filter control. |
| `SystemSection` / `FindingCard` | A system's findings; each card has severity, location, narrative, photos, recommendation, flag. |
| `Lightbox`, `RepairBar` | Photo overlay; floating repair-list summary. |

`app.jsx` holds the `REPORT` data object (systems → findings) and all interaction state. Swap `REPORT` to render any inspection.

## Conventions used
- Severity is the organizing principle — color-coded dot + badge + a left border accent on each finding card.
- Mono for report/system codes (`ROOF-01.1`), dates, license, sq ft, weather.
- One dark surface (the sidebar); report body on warm paper with white finding cards.
- Photos are placeholder tiles (drop real `media URIs` in when wiring to the API).

## Load order
`Icons.jsx` → `ReportComponents.jsx` → `app.jsx`. Each exports to `window`.
