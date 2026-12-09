# Llywellyn Labs

The Llywellyn Labs marketing site, built with Next.js App Router and React.

## Requirements

- Node.js 20.9 or newer
- npm

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build locally |

Run `npm run build` before `npm start`.

## Routes and metadata

- `/` — Studio landing page
- `/terms` — Privacy policy and terms
- `/sitemap.xml` — Search engine sitemap
- `/robots.txt` — Crawler rules
- `/manifest.webmanifest` — Web application manifest

The production site origin is configured in `app/site-config.ts`.

## Static assets

Files in `public/` are served from the site root. For example, `public/logo.png` is available at `/logo.png`.
