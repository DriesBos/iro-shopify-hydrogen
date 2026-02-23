# Netlify Hosting and Deployment

## Hosting Baseline
- Primary host: `Netlify`
- Runtime target: Next.js App Router on Netlify-managed runtime

## Environment Strategy
- Use preview deploys for branch/PR validation.
- Deploy production from `main`.

## Deployment Requirements
- Configure required Shopify environment variables in Netlify site settings.
- Keep all secret tokens server-only.
- Validate localization and cart flows on preview deploys before production release.
