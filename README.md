# Rabi’s Guest House & Studio Apartments | Website Project

Executive boutique accommodation website for **Rabi’s Guest House** (31 Baden Powell Ave, Libertas, Mahikeng) and **Rabi’s Studio Apartments** (860 North St, Golf View, Mahikeng).

## Quick Start

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
```

The production-ready static site is generated in `dist/`. Deploy the contents of that directory with your hosting provider.

## GitHub Pages

Every push to `main` builds and deploys the site to [https://codevenientlab.github.io/Rabis-Guesthouse/](https://codevenientlab.github.io/Rabis-Guesthouse/). The workflow configures GitHub Pages and publishes the Vite build automatically.

Designed & Engineered by Codevenient Consulting.

## Structure

- `src/data.js`: rooms, properties, stay presets, policy text, contact details
- `src/dates.js`: date helpers
- `src/components/`: stay planner modal, policy modal, footer
- `src/index.css`: brand colour tokens (edit the `@theme` block to re-skin)
