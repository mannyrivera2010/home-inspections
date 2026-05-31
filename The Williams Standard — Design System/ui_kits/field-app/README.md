# UI Kit — Inspector Field App (mobile)

A high-fidelity, interactive recreation of the on-site tool inspectors use to run a checklist, record findings, attach photos, and submit a certified report. Built with React + Babel, the `ios-frame.jsx` device bezel, the root design tokens, and the seal brand assets.

> No production source existed for this brand, so this kit is an **original on-brand build**. It is the reference implementation of the mobile surface.

## Run it
Open `index.html` — it renders inside an iPhone frame. The full click-through flow works:

**Today (jobs)** → tap a job → **Inspection** (11-system checklist with live progress ring) → tap a system → **Finding entry** (condition, photos, note → Save) → **Review report** (status tallies + findings) → **Certify & submit** → confirmation.

The first job (412 Cedar Hollow Rd) ships with three findings pre-logged so the progress ring and statuses are populated.

## Components
| File | Component(s) | Notes |
|---|---|---|
| `ios-frame.jsx` | `IOSDevice` (+ helpers) | Device bezel, status bar, dynamic island, home indicator. Starter component. |
| `Icons.jsx` | `Icon` | Same curated Lucide set as the website kit. |
| `FieldUI.jsx` | `StatusChip`, `ProgressRing`, `TopBar`, `PrimaryBtn`, `TabBar`, `STATUS` | Shared primitives + the finding-status map. |
| `Screens.jsx` | `JobList`, `JobCard`, `InspectionDetail`, `SystemRow` | Today list + systems checklist. |
| `Screens2.jsx` | `FindingEntry`, `ReportSummary`, `SubmittedOverlay` | Finding capture, review, and the certified confirmation. |
| `app.jsx` | `FieldApp` | Data (`SYSTEMS`, `INITIAL_JOBS`) + navigation state machine; owns findings state. |

## Conventions used
- Custom branded chrome (not the default iOS list/nav) — `TopBar` clears the status bar/island with a 54px top inset.
- Status is always **dot + label** in the four finding colors (`STATUS` map) — never emoji.
- Mono is used for times, system codes (`ROOF-01`), sq ft, and booking/report IDs.
- Primary actions are ink; the "certify/submit" affirmative action is brass.
- Touch targets ≥ 44px; bottom action bars sit above the home indicator.

## Reuse
Load order matters: `ios-frame.jsx` → `Icons.jsx` → `FieldUI.jsx` → screens → your composition. Each component exports to `window`.
