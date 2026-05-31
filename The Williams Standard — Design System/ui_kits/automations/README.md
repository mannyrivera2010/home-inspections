# UI Kit — Automations Builder

A recreation of the **Advanced Automations** rule builder described in the Spectora context doc (`../../reference/spectora-integration-context.md`): **Triggers → Conditions (AND/OR) → Actions (webhook)**. Built with React + Babel, the root design tokens, and the seal brand assets.

> Original on-brand build. Models the documented engine: webhooks are configured in a UI rules engine, not via API.

## Run it
Open `index.html`. Left rail lists saved automations (active/paused dot); the canvas is a three-block vertical flow:

- **When** (brass) — pick the trigger (`Report Published`, `Inspection Scheduled`, `Payment Processed`, …).
- **Only if** (steel) — condition rows (`field` · `operator` · `value`) joined by **ALL (AND)** or **ANY (OR)**; add/remove rows live.
- **Do this** (green) — action type; for **Webhook**, set method + target URL.

A live **plain-English summary** updates as you edit. Top bar: inline-editable name, enable/pause toggle, Test, and Save (turns green on save). The seeded "Sync commercial radon reports" rule mirrors the doc's example (`Service Name contains "Commercial"` AND `Attachment Name contains "Radon"` → webhook).

## Components (`AutomationComponents.jsx`)
`RuleList` · `FlowBlock` · `TriggerEditor` · `ConditionsEditor` · `ActionEditor` · plus form primitives `Sel`, `Txt`, `Toggle`, `Field`. Data lists (`TRIGGERS`, `FIELDS`, `OPERATORS`, `ACTION_TYPES`) and all components export to `window`.

`app.jsx` owns the `rules` array + active selection and all edit handlers.

## Conventions used
- Color-coded flow stages (brass / steel / green) connected by hairline drop lines.
- Native `<select>` restyled with a custom chevron; brass focus ring on inputs.
- Mono for webhook URLs and the AND/OR connectors.

## Load order
`Icons.jsx` → `AutomationComponents.jsx` → `app.jsx`.
