[Русский](README.md) | [English](README.en.md)

# DAF International — Distressed Assets Fund (`ASSETS_FOLIO` v2.44)

[![Verify](https://github.com/alxbykov-dev/assets/actions/workflows/verify.yml/badge.svg)](https://github.com/alxbykov-dev/assets/actions/workflows/verify.yml)
[![Deploy GitHub Pages](https://github.com/alxbykov-dev/assets/actions/workflows/pages.yml/badge.svg)](https://github.com/alxbykov-dev/assets/actions/workflows/pages.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Interactive analytics platform and reference database for the international distressed assets fund **DAF International** — part of the **[alxbykov.ru](https://alxbykov.ru)** portfolio.

- **GitHub Pages demo:** https://alxbykov-dev.github.io/assets/
- **Production site:** https://assets.alxbykov.ru

> The web application interface is in Russian; this repository provides bilingual RU/EN documentation.

---

## Screenshots

### Hero & Fund Metrics
![DAF International Hero](screenshots/hero.png)

### Auction Platforms Catalog (114 platforms, 69 countries)
![Auction Platforms Catalog](screenshots/platforms.png)

### Country Ratings by ROI & Accessibility (35 countries)
![Country Ratings](screenshots/ratings.png)

### Launch Roadmap (4 phases)
![Launch Roadmap](screenshots/roadmap.png)

### Jurisdictions & Legal Structures (7 jurisdictions, 13 entity types)
![Jurisdictions and Legal Structures](screenshots/offshore.png)

### Footer & alxbykov.ru Project Family
![Footer and alxbykov.ru Projects](screenshots/footer.png)

---

## Key Features

| Section | Highlights |
| --- | --- |
| **Platforms Catalog** | **114** auction platforms across **69** countries & territories with search, region, and asset-category filtering |
| **Country Ratings** | **35** rated countries with ROI, discount, liquidity, and non-resident access indicators |
| **Launch Roadmap** | **4 phases** of fund setup and operational launch tasks |
| **Jurisdictions & Entities** | **7** key jurisdictions (UAE, Cyprus, Georgia, Hong Kong, Singapore, etc.) and **13** legal entity types |
| **Economics & Strategy** | Target IRR 20–35%, $5K minimum entry, 200,000+ lots overview |
| **PWA & SEO** | Web App Manifest, OpenGraph/Twitter metadata, responsive dark UI |

---

## Tech Stack

- **Framework:** Next.js 16.5 (App Router, `output: "standalone"`)
- **Language:** TypeScript 5
- **Styling & UI:** Tailwind CSS 4, shadcn/ui, Lucide React, Framer Motion
- **Auth & Database:** NextAuth (fail-closed), Prisma + SQLite
- **Deployment:** Standalone Node.js server / static GitHub Pages demo (`pages-site/`)

---

## Quick Start

```bash
# Install dependencies
npm ci

# Development server (http://localhost:3000)
npm run dev

# Typecheck & production build
npx tsc --noEmit
npm run build
```

Run the standalone production server:

```bash
NODE_ENV=production PORT=3000 HOSTNAME=0.0.0.0 node .next/standalone/server.js
```

---

## Project Structure

```text
assets/
├── src/
│   ├── app/                  # Next.js App Router, layout, API routes
│   ├── components/           # Landing sections & UI components (shadcn/ui)
│   ├── hooks/                # Custom React hooks
│   └── lib/                  # Fund dataset (fund-data.ts), version (version.ts)
├── public/                   # PWA icons, manifest.json, robots.txt
├── pages-site/               # Static snapshot for GitHub Pages (/assets/)
├── screenshots/              # Current v2.44 screenshots
├── docs/                     # Versioning & data review notes
├── .github/workflows/        # CI (verify.yml) & Pages deploy (pages.yml)
├── README.md                 # Documentation (RU)
├── README.en.md              # Documentation (EN)
└── LICENSE                   # MIT License
```

---

## Documentation

- [docs/VERSIONING.md](docs/VERSIONING.md) — versioning and backup conventions
- [docs/REVIEW-v2.43.md](docs/REVIEW-v2.43.md) — primary-source review notes for catalog & tax data

> **Disclaimer:** Jurisdiction, tax, fee, and auction participation data are provided for reference and analytical purposes only and must be independently verified before making any investment decisions.

---

## Author

**Alexander Bykov** — [@alxbykov-dev](https://github.com/alxbykov-dev)

- Portfolio: [alxbykov.ru](https://alxbykov.ru) · [alxbykov.com](https://alxbykov.com)
- Other public projects: [ACADEM_SQL](https://github.com/alxbykov-dev/ACADEM_SQL)

---

## License

Released under the [MIT License](LICENSE).
