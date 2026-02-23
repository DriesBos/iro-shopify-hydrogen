# Shopify API, Hydrogen Patterns, and MCP

## Shopify GraphQL Integration
- Primary API data domains: products, collections, menus/navigation, cart operations, checkout handoff.
- Implement a typed GraphQL client wrapper for endpoint/auth/error handling.
- Keep GraphQL query documents versioned and reusable.

## Hydrogen Usage in Next.js
- Decision: Option A is selected. Next.js is the runtime; Hydrogen is used for patterns/utilities only.
- Hydrogen is used as a reference toolkit/pattern source, not as the app runtime.
- Reuse Hydrogen ideas for commerce query organization.
- Reuse Hydrogen ideas for cart/session patterns.
- Reuse Hydrogen ideas for localization and market-aware data shaping.
- Do not couple app routing/deployment to Remix/Hydrogen runtime assumptions.

## Shopify MCP Integration
- Configure Shopify MCP in the local coding assistant environment.
- Use MCP to inspect Shopify schema/capabilities during implementation.
- Keep runtime behavior aligned with official Shopify API documentation.
- MCP is a development assistant layer, not a production dependency.
