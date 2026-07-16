# Culture Flows

**An interactive 3D globe visualizing migration, trade, and cultural exchange between world cities.**

Built as a technical portfolio piece under [Mendez AI Labs](https://github.com/sergiomendez2026/Mendez-AI-Labs) — demonstrates real-time data visualization, 3D interaction design, and a production-grade frontend architecture.

![status](https://img.shields.io/badge/status-portfolio--demo-9D7CE8) ![stack](https://img.shields.io/badge/stack-Next.js%20%2B%20Three.js-4CC9E8) [![demo](https://img.shields.io/badge/demo-culture--flows.vercel.app-E8A94C)](https://culture-flows.vercel.app)

### 🔴 [Live demo → culture-flows.vercel.app](https://culture-flows.vercel.app)

## What it does

A rotating 3D globe renders animated arcs between cities, color-coded by flow type — migration, trade, and cultural exchange. Filters let you isolate a flow type, set a minimum intensity threshold, or focus on a single city's connections. Hovering a city or arc surfaces a HUD-style readout.

## Stack

- **Next.js 14** (App Router, TypeScript)
- **Three.js** via **react-three-fiber** + **drei** — the globe, arcs, and camera controls
- **Zustand** — filter and selection state
- **Tailwind CSS** — design tokens for the dark HUD interface

## Data model

The dataset is intentionally shaped like the output of an ETL step, so swapping in real data later doesn't require touching components:

```ts
City  { city_id: "c001", name, country, lat, lon, population }
Flow  { flow_id: "f001", origin_city_id, dest_city_id, flow_type, weight, label }
```

`lib/data.ts` currently ships with a realistic sample dataset (18 cities, 24 flows). To use real data, replace the arrays in that file — or point `lib/queryFlows.ts` at an API/Supabase call with the same shape.

## Development

Want to run it yourself or contribute? Clone the repo, then:

```bash
npm install
npm run dev
```

This starts a local dev server for testing changes before pushing. The live version at [culture-flows.vercel.app](https://culture-flows.vercel.app) always reflects the latest `main` branch.

## Deploying

This is a static-friendly Next.js app — deploys cleanly to [Vercel](https://vercel.com) with zero config:

```bash
npx vercel
```

## Roadmap

- [ ] Swap sample data for real dataset (Excel → Python ETL → JSON/Supabase)
- [ ] City search with autocomplete
- [ ] Shareable deep links per filter state
- [ ] Mobile touch controls tuning

---

Part of the [Mendez AI Labs](https://github.com/sergiomendez2026/Mendez-AI-Labs) ecosystem.