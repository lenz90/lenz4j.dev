# Vercel Deployment

Vercel is the main hosting platform for `lenz4j.dev`.

## GitHub Workflow

1. Push this repository to GitHub.
2. Import the repository in Vercel.
3. Keep the detected Next.js settings.
4. Deploy from the main branch.

## Preview Deployments

Vercel creates preview deployments for pull requests. Use previews to validate bilingual routes, responsive layout, and content visibility before merging.

## Custom Domain

Add `lenz4j.dev` in the Vercel project domain settings and follow Vercel's DNS instructions for the domain provider.

## Environment Variables

No environment variables are required in v1.

Future phases may add variables for Supabase, API URLs, or Java demo service endpoints. Any new variable must be documented before use.
