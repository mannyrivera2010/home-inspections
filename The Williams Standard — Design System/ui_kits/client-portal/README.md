# UI Kit — Client / Agent Portal

The logged-in **client portal** where a homebuyer (or their agent) tracks everything about their inspections: upcoming jobs, published reports, invoices, and agreements to sign. Built with React + Babel, the root design tokens, and the seal brand assets.

> Original on-brand build (no production source). Maps to the Spectora-style platform domain in `../../reference/spectora-integration-context.md`: scheduling, reports, fees/invoices, and signed agreements.

## Run it
Open `index.html`. Top-nav app with five sections:

- **Overview** — greeting, stat cards (upcoming / reports ready / balance due), the **next-inspection** card, recent reports, an **Action needed** column (pending agreement + due invoice), and an activity timeline.
- **Inspections** — all upcoming & completed inspections; completed ones link to the report.
- **Reports** — published reports with a severity mini-summary; **View report** opens the report-viewer kit in a new tab.
- **Invoices** — pay outstanding invoices (live balance recalculates).
- **Documents** — review & sign agreements.

Working interactions: tab navigation, **Pay now** (invoice → Paid, balance updates), **Review & sign** (agreement → Signed), and cross-kit linking to `../report-viewer/`.

## Components (`PortalComponents.jsx`)
`PortalNav` · `StatCard` · `NextInspection` · `ReportRow` · `InvoiceRow` · `AgreementCard` · `ActivityItem` · `Panel` · `SectionTitle` — all export to `window`.

`app.jsx` holds the data (`USER`, `INSPECTIONS`, `REPORTS`, `invoices`, `agreements`, `activity`) and interaction state.

## Conventions used
- Top horizontal nav with a brass active-underline (distinct from the report-viewer's dark sidebar).
- Severity reuses the report-viewer dot colors; status pills reuse the semantic palette.
- Mono for invoice numbers, report numbers, dates, amounts.
- The one dark surface is the featured next-inspection card.

## Load order
`Icons.jsx` → `PortalComponents.jsx` → `app.jsx`.
