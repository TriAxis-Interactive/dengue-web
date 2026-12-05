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
