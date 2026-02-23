# Architecture and Frontend Conventions

## Core Stack

- Framework: `Next.js` (latest stable) with `App Router`
- Language: `TypeScript`
- Styling: Sass CSS Modules (`*.module.sass`)
- Ecommerce backend: `Shopify`
- Data API: `Shopify Storefront GraphQL API`

## Frontend Architecture

- Route system: `app/` directory only (`App Router`).
- Server-first approach: use Server Components by default.
- Use Client Components only when interactivity is required.
- Execute GraphQL requests server-side by default.
- Rendering strategy for stable content: prefer static rendering for collections/editorial pages.
- Rendering strategy for dynamic content: use server rendering for cart and personalized flows.

## Styling Rules

- Use Sass module files named `*.module.sass`.
- Use a `styles/` folder with `vars.sass`, `globals.sass`, `mixins.sass`, and `typography.sass`.
- Use BEM naming for class names in Sass modules (for example `product-card__title--featured`).
- Keep styles colocated with components.
- Use design tokens via Sass variables/maps.
- No global utility framework dependency by default.

## Engineering Standards

- Keep API access logic isolated from UI components.
- Validate external API responses and handle null/partial states.
