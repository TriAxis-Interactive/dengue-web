# dengue-web

Authority-facing dashboard for the Dengue Early-Warning system.

This Next.js app is the central information hub. Health officials use it to see forecasts, citizen reports, CNN results, and maps in one place so they can prioritize action.

## What this repo does

- **Dashboard overview** — Summarize current risk, recent reports, and key alerts.
- **Forecast views** — Show district-level dengue incidence / risk predictions from the ML pipeline (via the backend).
- **Maps** — Visualize dengue incidents, likely breeding areas, and citizen photo reports.
- **Report review** — List and open citizen reports, including CNN overlay / analysis where available.
- **Alerts** — Surface notifications and priority signals for decision-makers.

## What this repo does not do

- Train or host ML models
- Accept citizen photo uploads directly (that flows mobile → backend → S3)
- Define the shared API contract (consumes OpenAPI / types from `dengue-shared`)

## Scaffold status

Next.js app tree is a **scaffold** (empty stubs). Implement UI against `dengue-backend` public APIs only. Do not call S3 or `dengue-ml` directly.

## Team ownership

| GitHub | Role |
|--------|------|
| **ssg1113** | Primary owner — dashboard UI and data fetching from backend |
| **ashmax77** | Does not own this UI; coordinates only if contract/backend GET forecasts change |

Public backend paths for this app: see `dengue-backend/README.md` (ssg1113). Org rules: `dengue-shared/CONTRIBUTING.md`.

## Pinned contract

Pinned: **`dengue-shared` git tag `v0.1.0`** ([ADR 008](https://github.com/TriAxis-Interactive/dengue-aware-Sri-Lanka/blob/v0.1.0/docs/decisions/008-lock-openapi-v0.1.0-web-aligns.md)).  
Repo: https://github.com/TriAxis-Interactive/dengue-aware-Sri-Lanka/tree/v0.1.0  
Prefer OpenAPI codegen from that tag; until then use `@dengue-aware/shared` enums. Live UI must use OpenAPI paths/enums only (`RiskLevel` uses `very_high`, not `critical`). Mock-only routes (`/dashboard/summary`, `/maps/breeding-areas`, status PATCHes) are **not** in `v0.1.0` — align or drop them before going live.

## How this app gets data

1. Set `NEXT_PUBLIC_API_BASE_URL` (see `.env.example`) to the backend `/v1` base.
2. Set `NEXT_PUBLIC_USE_MOCK_DATA=false` to connect to the live FastAPI backend (defaults to `true` for standalone UI development with Sri Lanka demo data).
3. Live forecasts call `GET /forecasts?horizonDays=7|14|28` and adapt OpenAPI `Forecast` → dashboard `DistrictForecast` (`lib/forecast-adapter.ts`). Risk uses OpenAPI `very_high` (not `critical`).
4. Send `Authorization: Bearer <JWT>` when backend requires it (forecast GETs currently work without JWT for local verify).
5. Use only public OpenAPI endpoints for live data — never `/internal/ml/*`. Non-contract mock routes stay mock-only until a later tag.

## Branch naming

`web/<topic>` — e.g. `web/forecast-map`.
