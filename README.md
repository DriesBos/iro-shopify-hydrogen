# Iro

Headless Shopify storefront scaffold using Next.js App Router, TypeScript, and Sass modules.

## Stack
- Next.js (App Router)
- TypeScript
- Sass CSS Modules
- Shopify Storefront GraphQL API (server-side)
- Netlify deployment target

## Local setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create local environment file:
   ```bash
   cp .example.env .env.local
   ```
3. Fill required Shopify values in `.env.local`.
4. Start development server:
   ```bash
   npm run dev
   ```

## Scripts
- `npm run dev`
- `npm run build`
- `npm run start`
- `npm run lint`
- `npm run typecheck`

## Notes
- Shopify tokens stay server-only in `lib/shopify/client.ts`.
- If Shopify env keys are missing, homepage renders an empty-state message instead of crashing.
# iro-shopify-hydrogen
