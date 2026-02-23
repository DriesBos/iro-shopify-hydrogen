# Environment Keys Reference

`.example.env` is the source of truth. Keep this list synchronized with that file.

## Required
- `SHOPIFY_STORE_DOMAIN`: Shopify store domain (for example `your-store.myshopify.com`)
- `SHOPIFY_STOREFRONT_ACCESS_TOKEN`: Storefront API access token
- `SHOPIFY_STOREFRONT_API_VERSION`: pinned Storefront API version

## Recommended
- `NEXT_PUBLIC_DEFAULT_LOCALE`: default locale (`ja`)
- `NEXT_PUBLIC_SUPPORTED_LOCALES`: supported locales (`ja,en`)
- `NEXT_PUBLIC_SITE_URL`: public site URL

## Optional
- `SHOPIFY_PUBLIC_CHECKOUT_DOMAIN`: explicit checkout domain override
- `SHOPIFY_ADMIN_ACCESS_TOKEN`: server-only token for future admin automation
- `NETLIFY_AUTH_TOKEN`: token for Netlify CLI automation
- `NETLIFY_SITE_ID`: Netlify site id for scripted deploy workflows
