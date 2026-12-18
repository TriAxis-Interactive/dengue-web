# dengue-web

Authority-facing **dashboard** for the Dengue Early-Warning system (Sri Lanka).

Health officials use this Next.js app to review **district forecasts**, **citizen breeding-site reports**, **CNN habitat scores**, and **maps** in one place—so they can prioritize field action.

The UI talks **only** to [`dengue-backend`](https://github.com/TriAxis-Interactive/dengue-backend) public APIs. It never calls S3 or [`dengue-ml`](https://github.com/TriAxis-Interactive/dengue-ml) directly. Live mode requires officer `POST /auth/login`. Contract pin: [`dengue-shared` `v0.1.3`](https://github.com/TriAxis-Interactive/dengue-aware-Sri-Lanka/tree/v0.1.3).

---

## At a glance

| Area | What’s covered | Live API? |
|------|----------------|-----------|
| Dashboard home | Risk overview derived from forecasts | Yes (when mock off) |
| Forecast pages | 7 / 14 / 28-day district forecasts | Yes — `GET /forecasts` |
| Reports list / detail | Citizen reports + CNN overlay | Yes — `GET /reports` |
| HITL CNN label review | Confirm / correct model labels | Yes — `POST …/cnn-review` |
| Maps (incidents / breeding / reports) | Leaflet district & report views | Live breeding map plots `GET /reports` |
| Alerts page | Priority signals UI | Yes — live `GET /alerts`; mock mode keeps demo alerts |
| Guide | In-app guidance content | Static / local |

Default for local UI work: **`NEXT_PUBLIC_USE_MOCK_DATA=true`** (Sri Lanka demo data, no login). Set to `false` to hit a running backend; unauthenticated live routes redirect to `/login`.

---

## Sibling repositories

| Repo | Task | Link |
|------|------|------|
| **dengue-shared** | OpenAPI + enums this UI must follow | [dengue-aware-Sri-Lanka](https://github.com/TriAxis-Interactive/dengue-aware-Sri-Lanka) |
| **dengue-backend** | Public HTTP API this app consumes | [dengue-backend](https://github.com/TriAxis-Interactive/dengue-backend) |
| **dengue-ml** | Produces forecasts + CNN scores (via backend) | [dengue-ml](https://github.com/TriAxis-Interactive/dengue-ml) |
| **dengue-mobile** | Citizen photo capture → same report APIs | [dengue-mobile](https://github.com/TriAxis-Interactive/dengue-mobile) |

---

## What this app covers (in detail)

### 1. Dashboard & forecasts

- Home summary is **derived from live forecasts** (not a separate `/dashboard/summary` contract route).  
- Forecast views load `GET /forecasts?horizonDays=7|14|28` and adapt OpenAPI `Forecast` → UI `DistrictForecast` (`lib/forecast-adapter.ts`).  
- Risk levels use OpenAPI enums (`very_high`, not a custom `critical`).  
- District detail: `/forecast/[district]`.

**Evidence:** `app/page.tsx`, `app/forecast/`, `lib/api.ts`, `lib/forecast-adapter.ts`, `lib/queries.ts`.

### 2. Citizen report review + CNN

- List and open reports from `GET /reports` / `GET /reports/{id}`.  
- CNN analysis mapped for the UI (`lib/report-adapter.ts`) — breeding likely / unlikely / uncertain, confidence, model version.  
- Authorities can submit HITL corrections via `CnnLabelReviewPanel` → `POST /reports/{id}/cnn-review`.

**Evidence:** `app/reports/`, `components/reports/CnnLabelReviewPanel.tsx`, `lib/report-adapter.ts`.

### 3. Maps

- Routes: `/maps`, `/maps/incidents`, `/maps/breeding`, `/maps/reports`.  
- District / RDHS geo: `lib/sri-lanka-districts.json`, `lib/sri-lanka-rdhs.json`.  
- Breeding-area layers remain **mock** until a later contract tag adds them.

**Evidence:** `app/maps/`, Leaflet components under `components/`.

### 4. Alerts & guide

- Live `/alerts` uses `GET /alerts`. Mock mode keeps demo alerts without login.  
- `/guide` serves explanatory content for operators.

### 5. Demo imagery (mock mode)

Mock report photos used in standalone demos:

| Asset | Path |
|-------|------|
| Stagnant tires, construction pit, gutters, drums, canal, courtyard | [`public/mock-photos/`](public/mock-photos/) |

---

## How data flows

```mermaid
flowchart LR
  subgraph web [dengue-web]
    UI[Next.js pages]
    API[lib/api.ts]
  end

  B[dengue-backend /v1]
  ML[dengue-ml]
  M[dengue-mobile]

  UI --> API
  API -->|GET /forecasts · /reports| B
  API -->|POST /cnn-review| B
  ML -->|internal ingest| B
  M -->|POST /reports| B
```

---

## How we evaluate the UI against the backend

| Check | How |
|-------|-----|
| Forecasts match ML publish | Run backend + `dengue-ml` publish → set mock `false` → open `/forecast` |
| Report shows CNN | Upload/report on backend → ML `ops_daily` → open `/reports/{id}` |
| HITL round-trip | Submit review in UI → confirm via backend export / ML HITL pull |
| Contract safety | Live paths only use OpenAPI `v0.1.0` fields; mock-only routes stay behind mock flag |

**Automated tests:** not yet in this repo (use `npm run typecheck` + manual smoke). Backend owns API pytest coverage.

---

## Tech stack

| Piece | Choice |
|-------|--------|
| Framework | Next.js 15 (App Router) · React 19 · TypeScript |
| Data | TanStack React Query |
| Maps / charts | Leaflet · Recharts |
| UI | Radix primitives · Tailwind · lucide-react |

See `package.json`.

---

## Local run

```bash
cd dengue-web
npm install
cp .env.example .env.local
npm run dev
```

App: `http://localhost:3000`.

### Env (`.env.example`)

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_API_BASE_URL` | Backend `/v1` base (default `http://localhost:8000/v1`) |
| `NEXT_PUBLIC_USE_MOCK_DATA` | `true` = demo data; `false` = live backend |

With live mode (`NEXT_PUBLIC_USE_MOCK_DATA=false`), sign in as an officer first. The dashboard then reads forecasts, reports, CNN, HITL, and alerts from `dengue-backend` only — never S3 or `/internal/ml/*`. CORS must allow `http://localhost:3000`.

---

## Pinned contract

**`dengue-shared` tag [`v0.1.3`](https://github.com/TriAxis-Interactive/dengue-aware-Sri-Lanka/tree/v0.1.3)** ([ADR 014](https://github.com/TriAxis-Interactive/dengue-aware-Sri-Lanka/blob/v0.1.3/docs/decisions/014-openapi-v0.1.3-triage.md)).

Prefer OpenAPI codegen from that tag; until then shared shapes live in `types/openapi.ts` / adapters.  
**Not in the live contract:** `/dashboard/summary` stays derived; `/maps/breeding-areas` is not a public route. Live breeding maps use `GET /reports`. Live triage uses `PATCH /reports/{id}` and `PATCH /alerts/{id}`.

System narrative & forecast MAE plots: [`dengue-shared` README](https://github.com/TriAxis-Interactive/dengue-aware-Sri-Lanka#readme) · [`dengue-ml` README](https://github.com/TriAxis-Interactive/dengue-ml#readme).

---

## Branches

`web/<topic>` (e.g. `web/forecast-map`).

---

## What this repo does not do

- Train or host ML models  
- Accept citizen uploads as the primary capture path (mobile → backend)  
- Call `/internal/ml/*` or S3  

---

## Delivery status

| Item | Status |
|------|--------|
| Next.js dashboard shell + navigation | Done |
| Live forecast + report integration | Done (behind mock flag) |
| HITL CNN review panel | Done |
| Maps with local geo | Done; live breeding layers plot citizen reports |
| Alerts vs live API | Live `GET /alerts` plus officer `PATCH /alerts/{id}` |
| Automated UI tests | Pending |
| `@dengue-aware/shared` npm pin | Pending (manual OpenAPI types today) |
