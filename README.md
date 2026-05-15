# lenz4j.dev

Professional bilingual portfolio for Lizardo Enrique Mamani Sanchez. The site is a living CV for a Senior Java Backend Engineer / Senior Software Engineer profile focused on Java backend, APIs, payments, distributed systems, cloud-oriented platforms, technical coordination, and applied AI as a current focus.

## Tech Stack

- Next.js App Router
- TypeScript strict mode
- Tailwind CSS
- ESLint
- Vitest and Testing Library
- Static local content files for v1

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000/en` or `http://localhost:3000/es`.

Printable CV routes are available at:

- `http://localhost:3000/en/cv`
- `http://localhost:3000/es/cv`

## Build and Validate

```bash
npm run build
npm run validate
```

`validate` runs lint, typecheck, tests, and build.

## Vercel Deployment

Vercel is the target public host. Connect the GitHub repository in Vercel, keep the default Next.js framework detection, and deploy from the main branch. Pull requests create preview deployments automatically. No environment variables are required in v1.

## Bilingual Routing

The default public locale is English. `/` redirects to `/en`; Spanish lives at `/es`. The language toggle links between both locale routes.

## Adding Real Content

Content lives in `content/data/en.yml` and `content/data/es.yml`. Components are shared; only translated content data is duplicated. Optional public content must use `status: "published" | "draft" | "planned"`. Only `published` items render publicly.

## CV PDF

Use `/en/cv` or `/es/cv` for a browser-printable CV. If a manually designed PDF is preferred later, place the real CV PDF in `public/cv/` and enable `profile.cv` in both locale profile files. Do not add placeholder or fake PDFs.

## Roadmap

See `docs/ROADMAP.md` for future phases, including real projects, case studies, Supabase, Java demos, and a future RAG-based portfolio assistant.
