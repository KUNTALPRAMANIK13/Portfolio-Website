# Personal Website

A minimal portfolio built with Next.js (App Router), TypeScript, and Tailwind CSS. It showcases projects, skills, contact, and a downloadable resume.

## Features

- App Router with a single home page (`/`) containing sections: About, Skills, Projects, and Contact
- Reusable UI primitives: Badge, Button, Card
- Accessible header with quick section links and external profiles
- Resume served via API route (`/api/resume`) with inline view and `?download=1`

## Scripts

- dev: start the dev server with Turbopack
- build: production build
- start: run the built app
- lint: run Next.js ESLint

## Development

1. Install deps
2. Start dev server

```bash
npm i
npm run dev
```

Open http://localhost:3000.

## Project structure

- `src/app` — App Router pages and layout
- `src/components` — Header/Footer/UI components
- `src/app/api/resume/route.ts` — serves `public/Kuntal_Pramanik.pdf`
- `public` — static assets

## Notes

- Edit contact email and social links in `src/app/page.tsx` and `src/components/Header.tsx`.
- Keep your resume file at `public/Kuntal_Pramanik.pdf`.
