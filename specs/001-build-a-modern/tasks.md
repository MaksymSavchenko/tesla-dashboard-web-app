# Tasks: 001-build-a-modern (Tesla vehicle dashboard)

Feature directory: `/Users/max/Documents/spec-kit-test/specs/001-build-a-modern`
Related spec: `/Users/max/Documents/spec-kit-test/specs/001-build-a-modern/spec.md`

Execution rules:
- [P] marks tasks that can run in parallel (no file overlap)
- Tasks are ordered by dependencies: setup → tests (TDD) → models → services → endpoints → UI → polish

T001 - Setup project skeleton and dev tooling
- Description: Create Next.js project skeleton, configure TypeScript, ESLint, Prettier, and Husky pre-commit hooks. Add `package.json` scripts: `dev`, `build`, `start`, `lint`, `test`.
- Files/commands:
  - `npx create-next-app@latest frontend --typescript --use-pnpm` (or `npm` as preferred)
  - Add `package.json` scripts and devDeps for ESLint, Prettier, Husky
- Dependencies: none

T002 - Add README and Quickstart (from `quickstart.md`) [P]
- Description: Add `README.md` with Quickstart steps copied from `/specs/001-build-a-modern/quickstart.md` and include `CONSTITUTION` checklist from memory.
- Files:
  - `README.md`
- Dependencies: T001

T003 - Add contract tests (TDD) for `/me` and `/vehicles` endpoints [P]
- Description: Create failing contract tests that assert the OpenAPI contract at `/specs/001-build-a-modern/contracts/vehicles.openapi.yaml`.
- Files:
  - `tests/contract/test_me_contract.spec.ts` (or .js)
  - `tests/contract/test_vehicles_contract.spec.ts`
- Test assertions:
  - `GET /me` → 200 + `{ id, linked_vehicles }`
  - `GET /vehicles` → 200 + array of Vehicle objects matching schema
  - `GET /vehicles/{vehicleId}` → 200 + telemetry_snapshot
- Dependencies: T001

T004 - Create data models (TypeScript interfaces) from `data-model.md` [P]
- Description: Implement TypeScript interfaces for Owner, Vehicle, TripSummary, ChargingSession in `frontend/src/models/`.
- Files:
  - `frontend/src/models/owner.ts`
  - `frontend/src/models/vehicle.ts`
  - `frontend/src/models/trip.ts`
  - `frontend/src/models/charging.ts`
- Dependencies: T001

T005 - Implement a lightweight serverless token-exchange endpoint (minimal) [sequential]
- Description: Add a serverless function to handle OAuth redirect callback and exchange code for tokens. Store minimal token metadata encrypted in platform secrets or return to client for short-term use.
- Files:
  - `frontend/api/auth/callback.ts` (Vercel/Netlify serverless function)
  - `frontend/lib/auth.ts` (helper for token handling)
- Acceptance criteria:
  - Function accepts redirect requests and returns success status and token metadata
  - Documented in `quickstart.md`
- Dependencies: T001, T004

T006 - Implement API client layer (services) for contract endpoints [sequential]
- Description: Implement client methods to call `/me`, `/vehicles`, and `/vehicles/{id}` using fetch or axios and map to TypeScript models.
- Files:
  - `frontend/src/services/api.ts`
  - `frontend/src/services/tesla.ts`
- Acceptance criteria:
  - Methods return typed results and surface HTTP errors clearly
- Dependencies: T004, T005

T007 - Implement Dashboard UI: vehicle list and telemetry snapshot page [sequential]
- Description: Build React pages/components: `pages/index.tsx` (vehicle list), `pages/vehicles/[id].tsx` (detail). Use client-side fetch to call services and display data per requirements (battery, charging, location, timestamps).
- Files:
  - `frontend/src/components/VehicleCard.tsx`
  - `frontend/src/components/TelemetryView.tsx`
  - `frontend/pages/index.tsx`
  - `frontend/pages/vehicles/[id].tsx`
- Acceptance criteria:
  - Vehicle list loads after auth and shows last-known timestamps
  - Detail page shows telemetry snapshot and trip/charging summaries
- Dependencies: T006

T008 - Map integration (client-side) [P]
- Description: Integrate Leaflet/MapLibre for displaying lat/lon on vehicle detail page. Add a small marker and optional follow/zoom control.
- Files:
  - `frontend/src/components/MapView.tsx`
- Dependencies: T007

T009 - Implement export CSV/JSON feature (owner-initiated) [sequential]
- Description: Add an export button on vehicle detail that bundles telemetry and trip summaries into CSV and JSON and triggers download. Rate-limit to one export per 24 hours per account (enforce client-side + doc note for server-side enforcement if added).
- Files:
  - `frontend/src/utils/export.ts`
  - Component wiring in `TelemetryView` or `VehicleDetail`
- Dependencies: T006, T007

T010 - Add CI pipeline for build, lint, and contract tests [sequential]
- Description: Add GitHub Actions (or chosen CI) workflow that installs dependencies, runs `npm run build`, `npm run lint`, and executes contract tests (which will initially fail until implementation exists).
- Files:
  - `.github/workflows/ci.yml`
- Dependencies: T001, T003

T011 - Polish: accessibility, WCAG checks, responsive tweaks, and README updates [P]
- Description: Ensure pages include `lang`, `meta viewport`, accessible labels, keyboard navigation, and color contrast checks. Update README and quickstart with any infra notes.
- Files:
  - `frontend/src/components/*` updates
  - `README.md` updates
- Dependencies: T007, T008

T012 - Security & privacy: add data retention UI and deletion/export controls [sequential]
- Description: Implement settings page to allow owner to set retention (30/90 days) and request data export/deletion. Log consent timestamps.
- Files:
  - `frontend/pages/settings.tsx`
  - `frontend/src/services/privacy.ts`
- Dependencies: T006, T007

Parallel groups examples:
- Group A [P]: T002, T003, T004 (docs, contract tests, models) can run in parallel
- Group B [P]: T008, T011 (map integration, accessibility polish) can run in parallel once UI skeleton exists

Agent commands (examples)
- To scaffold project: `npx create-next-app frontend --typescript`
- To run tests: `npm run test`
- To run dev server: `npm run dev`

---

Notes:
- All tasks are written to be executable by an LLM developer or an engineer. Where platform-specific secrets or deployment steps are needed, the task references `quickstart.md` for follow-up.
