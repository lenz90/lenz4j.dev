# Content Governance

Only truthful, public-safe content can appear on the homepage.

The source of truth is YAML:

- `content/data/en.yml`
- `content/data/es.yml`

Keep matching IDs between locales so translations can be validated.

## Publication Status

- `published`: visible publicly
- `draft`: work in progress, hidden publicly
- `planned`: future idea, hidden publicly

Only `published` content renders.

## Truthfulness Rules

- No fake metrics
- No fake clients
- No fake projects
- No fake case studies
- No fake certifications
- No confidential employer or client data
- No overclaiming
- Every public claim must be based on real experience or clearly framed as current focus, learning, design, or exploration

## Adding Projects or Case Studies

Add real content to both YAML files with `status: "draft"` first. Publish only when the content is public-safe and backed by real work that can be described without confidential details.

## Printable CV

The printable CV routes use the same truthful content model plus education, languages, and volunteer facts. Keep the CV concise and do not add claims that are not backed by content data.

## Earlier Experience

`earlierExperience` exists in the YAML schema for older roles and supports the `15+ years` positioning. Keep it concise and render it in the printable CV only unless the homepage scope is explicitly changed. Do not add roles that are not public-safe.

## Certifications

Use `certifications` for a curated shortlist only. Prefer 4-6 high-signal certifications that support Java/backend, cloud, architecture, distributed systems, technical leadership, or AI focus. Do not publish every Credly badge if it creates noise.

## Publishing and Unpublishing

Change `status` to `published` to show content. Change it to `draft` or `planned` to hide it. Empty sections and sections with no published items must not render.
