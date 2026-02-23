function normalizeShopifyDomain(rawDomain: string | undefined): string {
  if (!rawDomain) {
    return "";
  }

  return rawDomain
    .trim()
    .replace(/^https?:\/\//, "")
    .replace(/\/+$/, "")
    .replace(/\.+$/, "");
}

const shopifyStoreDomain = normalizeShopifyDomain(process.env.SHOPIFY_STORE_DOMAIN);
const shopifyStorefrontAccessToken = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN?.trim() ?? "";
const shopifyStorefrontApiVersion = process.env.SHOPIFY_STOREFRONT_API_VERSION?.trim() ?? "";

export const env = {
  shopifyStoreDomain,
  shopifyStorefrontAccessToken,
  shopifyStorefrontApiVersion,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL?.trim() ?? "http://localhost:3000",
  defaultLocale: process.env.NEXT_PUBLIC_DEFAULT_LOCALE?.trim() ?? "ja",
  supportedLocales: process.env.NEXT_PUBLIC_SUPPORTED_LOCALES?.trim() ?? "ja,en"
};

export const hasShopifyCredentials = Boolean(
  env.shopifyStoreDomain && env.shopifyStorefrontAccessToken && env.shopifyStorefrontApiVersion
);

export function getShopifyEndpoint(): string {
  if (!hasShopifyCredentials) {
    throw new Error(
      "Missing required Shopify environment keys. Check SHOPIFY_STORE_DOMAIN, SHOPIFY_STOREFRONT_ACCESS_TOKEN, and SHOPIFY_STOREFRONT_API_VERSION."
    );
  }

  return `https://${env.shopifyStoreDomain}/api/${env.shopifyStorefrontApiVersion}/graphql.json`;
}
