# Iro Agent Guide

Iro is a custom headless Shopify storefront for one-of-one recycled kimono pieces, built with Next.js (App Router, TypeScript) and deployed to Netlify.

## Essentials
- Stack baseline: `Next.js` (`App Router`) + `TypeScript` + Shopify Storefront GraphQL API.
- Hosting baseline: `Netlify` for preview and production deploys.
- Security baseline: keep private Shopify tokens server-only; never expose them in client bundles.
- Environment baseline: `.example.env` is the source of truth for required and optional keys.

## Commands
- Package manager: `npm` (default; no custom package-manager rules defined).
- Non-standard build/typecheck commands: none defined yet.

## Detailed Guides
- [Architecture and Frontend Conventions](docs/agents/architecture.md)
- [Shopify API, Hydrogen Patterns, and MCP](docs/agents/shopify-integration.md)
- [Localization and Payments](docs/agents/localization-payments.md)
- [Netlify Hosting and Deployment](docs/agents/hosting-netlify.md)
- [Project Setup Checklist](docs/agents/setup-checklist.md)
- [Environment Keys Reference](docs/agents/environment-keys.md)
