# SHVNIX — Custom Software Portfolio

A cinematic, single-page portfolio for SHVNIX, a custom software development team. It presents selected projects, services, technologies, working process, and contact details.

## Features

- Responsive portfolio with project, services, about, technology, process, and contact sections.
- Interactive Three.js scenes powered by React Three Fiber.
- Scroll-based movement and interface animations with GSAP, Framer Motion, and Lenis.
- Reduced-motion support and mobile-friendly layouts.
- Client-side project inquiry form that validates the fields and opens the visitor’s email app with a prepared message. The site does not submit or store form data.
- Search metadata, social sharing preview, structured data, `robots.txt`, and `sitemap.xml`.
- Static frontend deployment; no server, database, paid API, or environment variables required.

## Technology

- Next.js App Router and React
- TypeScript
- Tailwind CSS
- Three.js, React Three Fiber, and Drei
- GSAP and ScrollTrigger
- Framer Motion
- Lenis
- Lucide React

## Run locally

Requires Node.js 20 or newer and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available scripts

```bash
npm run dev       # Start the development server
npm run build     # Create a production build
npm run start     # Serve the production build locally
npm run lint      # Run ESLint
npx tsc --noEmit  # Check TypeScript types
```

## Project structure

```text
src/
  app/                 App Router page, layout, styles, icons, SEO routes
  components/
    layout/            Navigation, loading screen, and footer
    sections/          Portfolio page sections
    three/             Lazy-loaded 3D scenes
    ui/                Shared interface components
  data/                Project and site configuration
  hooks/               Shared React hooks
public/                Project screenshots, logo assets, and social preview
```

## Customize

- Update the public name, canonical domain, email, and social profiles in `src/data/site-config.ts`.
- Edit project titles, descriptions, technologies, and links in `src/data/projects.ts`.
- Edit section copy in `src/components/sections/`.
- Replace project screenshots and brand assets in `public/` as needed.
- Update page title, description, social metadata, and favicon references in `src/app/layout.tsx`.
- Update the social sharing artwork at `public/og-image.png`.
- The inquiry form uses `mailto:` and its destination is configured through `src/data/site-config.ts`.

## Deploy

Deploy as a standard Next.js project on Vercel:

1. Push the repository to GitHub.
2. Import the repository in Vercel.
3. Keep the default Next.js build settings and deploy.
4. Add the production domain in `src/data/site-config.ts` if it differs from the configured domain, then redeploy.

No environment variables are required.

## Copyright and permitted use

© 2026 SHVNIX. All rights reserved.

This portfolio and its source code, design, text, graphics, and other assets are proprietary. They are provided for viewing only. Do not copy, redistribute, publish, or reuse any part of this project without prior written permission from SHVNIX. No open-source license is granted by this repository.
