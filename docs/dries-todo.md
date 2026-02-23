# Dries TODO (Pre-Implementation)

Use this checklist before we continue implementation.

## 1) Shopify Store Setup
- [ ] Create Shopify store (development or production).
- [ ] Confirm store domain (example: `your-store.myshopify.com`).
- [ ] Add at least one test collection.
- [ ] Add at least 3-5 test products (with images, price, inventory, variants where relevant).
- [ ] Configure Japanese (`ja-JP`) as default language/market.
- [ ] Configure English (`en`) as secondary language option.
- [ ] Set currency to JPY.
- [ ] Enable Shopify Payments and confirm credit card methods are active.
- [ ] Decide if local methods (PayPay, etc.) are in phase 1.

## 2) Shopify API and Access
- [ ] Create a custom app in Shopify admin.
- [ ] Enable Storefront API access scopes needed for products, collections, and cart.
- [ ] Generate Storefront API access token.
- [ ] Choose pinned Storefront API version (keep this stable).

## 3) Netlify Setup
- [ ] Create/configure Netlify site for this project.
- [ ] Connect repository/branch strategy for preview + production.
- [ ] Add required environment variables to Netlify (Production environment).
- [ ] Add required environment variables to Netlify (Preview environment).

## 4) Figma and Design
- [ ] Create baseline design in Figma (homepage, PLP, PDP, cart, nav/footer).
- [ ] Prepare/share Figma file URL.
- [ ] Prepare/share specific node links for priority components/screens.
- [ ] Confirm JP/EN typography and spacing decisions in Figma.

## 5) MCP Readiness
- [ ] Confirm Shopify MCP is connected.
- [ ] Confirm Figma MCP is connected.
- [ ] Confirm both MCP servers can be queried from your coding environment.

## 6) Keys and Values To Gather

### Required (must-have)
- [ ] `SHOPIFY_STORE_DOMAIN`
- [ ] `SHOPIFY_STOREFRONT_ACCESS_TOKEN`
- [ ] `SHOPIFY_STOREFRONT_API_VERSION`

### Recommended (project config)
- [ ] `NEXT_PUBLIC_DEFAULT_LOCALE` (expected: `ja`)
- [ ] `NEXT_PUBLIC_SUPPORTED_LOCALES` (expected: `ja,en`)
- [ ] `NEXT_PUBLIC_SITE_URL` (Netlify URL or custom domain)

### Optional (only if needed)
- [ ] `SHOPIFY_PUBLIC_CHECKOUT_DOMAIN`
- [ ] `SHOPIFY_ADMIN_ACCESS_TOKEN` (server-only; only if admin automation is needed)
- [ ] `NETLIFY_AUTH_TOKEN` (for CLI automation)
- [ ] `NETLIFY_SITE_ID` (for scripted deploy workflows)

### MCP / Integration Access Details To Share
- [ ] Shopify MCP connection status (`connected` / `not connected`)
- [ ] Figma MCP connection status (`connected` / `not connected`)
- [ ] Figma file URL
- [ ] Priority Figma node links

## 7) Ready-to-Continue Hand-off
When you finish, share this in one message:
- Shopify store domain
- Storefront API token + API version
- Netlify site URL
- Figma file URL + node links
- Shopify MCP status
- Figma MCP status
