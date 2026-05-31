# UI Kit — Agency / Brokerage Team Portal (role-based access)

A B2B portal for real-estate **teams** — agents (realtors), team leads (brokers), and the managing broker — with **role-based access control**. Built with React + Babel, the root design tokens, and the seal brand assets.

> Original on-brand build. A partner-facing companion to the homebuyer `client-portal`: here a brokerage manages its people and its clients' inspections across teams.

## Run it
Open `index.html`. The headline feature is the **"Viewing as" role switcher** (top-right) — switch between **Managing Broker**, **Team Lead**, and **Agent** to watch the entire UI re-scope live.

What changes by role:
| | Agent | Team Lead | Managing Broker |
|---|---|---|---|
| **Data scope** | own clients | their team | entire brokerage |
| **Nav** | no Billing | no Billing | + Billing |
| **Team page** | read-only directory + lock note | manage their team, invite | manage all, change roles |
| **Identity** | Marcus Lee | Priya Shah | Jordan Vance |

Pages: **Overview** (role-scoped stats + recent inspections), **Inspections**, **Reports** (→ opens the report-viewer kit), **Team & roles** (member table + a permission matrix), **Billing** (broker-only).

Working interactions: role switching, role re-assignment (broker only, via inline select), member removal, invite (adds a pending member), and gated controls that appear/disappear per capability.

## Role model (`AgencyComponents.jsx`)
- `ROLES` — labels, tiers, colors, data scope.
- `IDENTITY` — who you "are" per role (drives scoping).
- `CAN` — capability gates: `{ billing, manageTeam, changeRole, invite }`.

Components: `RoleSwitcher` · `Sidebar` · `ScopeChip` · `MemberRow` · `RolePill` · `PermissionMatrix` · `LockedNote` · `StatCard` · `Panel`. `app.jsx` holds `MEMBERS` + `INSPECTIONS`, derives scoped views, and enforces the gates.

## Conventions used
- Light left-rail console layout (distinct from the homebuyer portal's top nav and the report viewer's dark rail).
- Role color language: brass = Managing Broker, steel = Team Lead, green = Agent — reused in pills, the switcher, and the matrix.
- Locked capabilities always render a `lock` glyph, never silently vanish without explanation on the Team page.

## Load order
`Icons.jsx` → `AgencyComponents.jsx` → `app.jsx`.
