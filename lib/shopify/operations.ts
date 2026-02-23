import { hasShopifyCredentials } from "@/lib/env";
import { type Locale } from "@/lib/i18n";
import { shopifyFetch } from "@/lib/shopify/client";
import { FEATURED_COLLECTIONS_QUERY } from "@/lib/shopify/queries";
import type { FeaturedCollectionsQueryResult, ShopifyCollection } from "@/lib/shopify/types";

const localeToLanguageCode: Record<string, string> = {
  ja: "JA",
  en: "EN"
};

export async function getFeaturedCollections(locale: Locale): Promise<ShopifyCollection[]> {
  if (!hasShopifyCredentials) {
    return [];
  }

  try {
    const data = await shopifyFetch<FeaturedCollectionsQueryResult>({
      query: FEATURED_COLLECTIONS_QUERY,
      variables: {
        first: 6,
        language: localeToLanguageCode[locale] ?? "JA"
      }
    });

    return data.collections.edges.map(({ node }) => ({
      id: node.id,
      handle: node.handle,
      title: node.title,
      description: node.description,
      imageUrl: node.image?.url ?? null,
      imageAltText: node.image?.altText ?? null
    }));
  } catch (error) {
    console.error("[shopify] Failed to load featured collections", error);
    return [];
  }
}
