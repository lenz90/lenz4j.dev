# AGENTS.md

## Mission

Maintain `lenz4j.dev` as a truthful bilingual living CV and professional engineering platform for Lizardo Enrique Mamani Sanchez.

## Truthfulness Rules

- Do not invent experience.
- Do not create fake metrics.
- Do not create fake projects or case studies.
- Do not create fake certifications.
- Do not expose confidential employer or client data.
- Every new public claim must be backed by content data and real experience.

## Exact Role Naming

- K-Lagan / AXA Seguros = Lead Software Engineer
- Yape / BCP = Senior Software Engineer
- Banco de Credito del Peru / BCP = Technical Lead

Yape / BCP must never be labeled as Lead in the public UI.

## RAG Wording

In v1, RAG must be described as design, proposal, current focus, learning, or exploration. Do not describe it as production-ready or as a production system.

## Content Publication

All optional content items use `status: "published" | "draft" | "planned"`. Only `published` items render publicly. Empty sections and sections with no published items must return `null`.

## Bilingual Rules

Supported locales are `en` and `es`. Default locale is `en`. Duplicate only translated content data, not components.

## Folder Ownership

- `app`: routing and page composition
- `components`: shared UI, layout, and sections
- `content/data`: localized YAML content data
- `i18n`: locale config and dictionaries
- `lib`: helpers and route utilities
- `types`: shared TypeScript types
- `docs`: architecture, deployment, content, and roadmap documentation

## Design System

Use the dark professional palette:

- Background: `#0B1120`
- Surface: `#111827`
- Primary accent: `#38BDF8`
- Secondary accent: `#A78BFA`
- Main text: `#E5E7EB`
- Muted text: `#94A3B8`
- Border: `#1E293B`
- Success: `#22C55E`

Keep the UI professional, technical, responsive, accessible, and free of fake coming-soon sections.

## Coding Conventions

Use TypeScript strict mode, App Router, server components where practical, small reusable components, and local YAML content helpers. Do not add external services without documenting setup and environment variables.

## Testing and Validation

After every change, run:

```bash
npm run validate
```

Required behavior:

- draft/planned content must not render publicly
- empty sections must not render
- `earlierExperience` is CV-only unless homepage scope is explicitly changed
- certifications must be curated for signal; do not dump every badge
- CV download must render only when a real PDF is configured
- role names must remain accurate
- RAG wording must not overclaim

## Architecture Changes

Before modifying architecture, update `docs/ARCHITECTURE.md` and `docs/ROADMAP.md`.
