# California College Athletics Dashboard

A recruitment tracking dashboard for California college baseball and basketball programs — built for **Malik Vaden** (Wooster HS, Reno NV, Class of 2026).

## Features

- **147 California schools** — D1, D2, D3, NAIA, and Community Colleges, all with active men's baseball and basketball programs
- **Recruitment tracker** — track application status, coach contact, financial aid, and notes per school, synced across devices via Supabase
- **Coach email templates** — one-click mailto links pre-filled with basketball and baseball recruitment emails
- **Multiple views** — card grid, sortable table, interactive Leaflet map, and side-by-side comparison (up to 4 schools)
- **Filters** — by division, conference, distance from Lakewood CA, tuition range, program rating, and acceptance rate
- **Acceptance rate badges** — color-coded Elite / Selective / Moderate / Accessible from College Scorecard API data
- **Athlete profile sidebar** — live stats pulled from MaxPreps (basketball + baseball)
- **CSV export** — download your full tracker state

## Tech Stack

- React 18 + Vite
- Supabase (Postgres + Realtime) for cross-device sync
- Leaflet / react-leaflet for the map view
- Google Fonts (Inter)
- No UI framework — custom CSS design system with dark athletic theme

## Data Sources

- School data: manually curated + CSV import
- Tuition / acceptance rates: US Dept of Education College Scorecard API
- Coach contacts: direct research
- Athlete stats: MaxPreps

## Local Development

```bash
npm install
npm run dev
```

## Supabase Setup

Run [supabase-setup.sql](./supabase-setup.sql) once in your Supabase SQL Editor to create the tracker table and enable Realtime.
