# Spectora integration context (reference)

> Provided by the client as the reference platform: **"Home inspection like Spectora."** This is a developer-facing API/automation reference for the Spectora home-inspection platform. It is stored here as **domain context** — it tells us what product surfaces and data exist in a Spectora-style inspection business. We are NOT cloning Spectora's UI or brand; we use it only to understand the workflow domain.

## What it tells us about the product
- **External scheduling / job creation** — contacts (clients + agents), inspections with property address, date/time, services. → maps to our marketing booking flow + a scheduling surface.
- **Inspector mobile app** — inspectors publish a finished report from the field. → our field app.
- **The report** — the published deliverable contains *categorized defects, severity ratings, and embedded media URIs*, plus a downloadable PDF. → our **web report viewer** (client-facing).
- **Financials** — fees, expected revenue/tax, invoices, "Payment Processed". → a future payments/invoicing surface.
- **Agreements** — signed inspection agreements archived for compliance. → a future agreements/e-sign surface.
- **Automations** — a rules engine: Triggers → Conditions (AND/OR) → Actions (e.g. webhook). → a future automations-builder surface.

## Severity vocabulary (informs our status colors)
Inspection findings are graded by severity. Our token map (`STATUS` / semantic colors) aligns:
Satisfactory · Monitor (maintenance) · Defect (repair) · Safety hazard.

---

## Original document (verbatim, for engineers who have Spectora access)

This document serves as a master context architectural reference for designing and implementing custom API workflows utilizing the Spectora platform. The system relies on a combination of RESTful endpoint interactions and event-driven webhook payloads configured via Spectora's Advanced Automations engine.

### 1. Architectural Overview
- **REST API:** standard HTTP methods (GET/POST/PUT/DELETE), JSON bodies, `Authorization: Bearer` API keys.
- **Event-Driven Webhooks:** configured in the "Advanced Automations" module; platform POSTs JSON payloads to listener URLs on state changes (report published, invoice paid, etc).
- **Rate Limiting:** client must implement exponential backoff + retry.

### 2. Core API Workflows
**A. External Scheduling & Job Creation** — `GET /v1/contacts` (verify) → `POST /v1/contacts` (create) → `POST /v1/inspections` (address, date/time, services, contact IDs) → engine auto-assigns template + legal agreements by service code.

**B. Post-Inspection Data Extraction** — Webhook `Report Published` (sends `inspection_id`, `report_id`) → `GET /v1/reports/{id}` (full structure: categorized defects, severity ratings, media URIs) → map to external schema → fetch PDF for archival.

**C. Financial / ERP Sync** —
| Trigger | Endpoint / Webhook | Action |
|---|---|---|
| Inspection Scheduled | `GET /v1/inspections/{id}/fees` | extract revenue + tax → pending invoice |
| Payment Received | Webhook `Payment Processed` | mark invoice paid, log txn id |
| Agreement Signed | Webhook `Agreement Signed` | archive signature/document URL |

### 3. Webhook Configuration (Advanced Automations)
Webhooks are configured in the UI rules engine, not via API:
- **Triggers** (When): `Inspection Scheduled`, `Report Published`, `Attachment Added`, …
- **Conditions** (Only send if): AND/OR filters, e.g. `Service Name contains "Commercial"` AND `Attachment Name contains "Radon"`.
- **Actions** (Do this): output format, e.g. `Webhook` + target URL.
