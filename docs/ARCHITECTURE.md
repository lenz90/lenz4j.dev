# Architecture

## Current Architecture

```mermaid
flowchart LR
  Browser --> Vercel[Vercel]
  Vercel --> Next[Next.js App Router]
  Next --> Locale[Locale Route /en or /es]
  Locale --> Content[Local YAML Content Files]
  Content --> Render[Conditional Public Rendering]
```

The site is a static-content Next.js application. Locale pages and printable CV routes load local YAML content through `i18n/dictionaries.ts`, validate it, then components render only published content.

## Content Pattern

Optional content uses `status: "published" | "draft" | "planned"`. Helpers in `lib/content.ts` sort and filter public content.

## Future Architecture

```mermaid
flowchart LR
  Next[Next.js on Vercel] --> BFF[API Routes / BFF]
  BFF --> Supabase[Supabase Content Backend]
  BFF --> Java[Java Demo Services]
  Next --> Assistant[Future AI Portfolio Assistant]
  Assistant --> RAG[RAG Index]
```

Future additions may include API routes, Supabase-backed content, Java demo services, and an AI portfolio assistant. New services require documented setup and environment variables.
