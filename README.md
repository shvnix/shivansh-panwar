# SHVNIX portfolio

A statically rendered Next.js portfolio with a frontend-only project inquiry flow. The form validates in the browser and opens the visitor’s email app with a prepared message; this site does not transmit or store form data.

## Run locally

```sh
npm install
npm run dev
```

## Customize

- Update the contact address and social profiles in `src/data/site-config.ts`.
- Edit project copy, technology labels and showcase links in `src/data/projects.ts`.
- Replace the default `shvnix.dev` site URL in `src/data/site-config.ts`, `src/app/layout.tsx`, `src/app/robots.ts` and `src/app/sitemap.ts` when the final domain is known.
- The about section is intentionally editable copy; no work history, client claims or metrics are presented as facts.

## Deploy

Connect this repository to Vercel and use the standard Next.js build settings. No environment variables, API routes or backend services are required.
