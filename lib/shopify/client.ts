import "server-only";
import { env, getShopifyEndpoint, hasShopifyCredentials } from "@/lib/env";

type ShopifyError = {
  message: string;
};

type ShopifyResponse<TData> = {
  data?: TData;
  errors?: ShopifyError[];
};

type ShopifyFetchArgs<TVariables extends Record<string, unknown>> = {
  query: string;
  variables?: TVariables;
  revalidate?: number;
};

export async function shopifyFetch<
  TData,
  TVariables extends Record<string, unknown> = Record<string, unknown>
>({ query, variables, revalidate = 300 }: ShopifyFetchArgs<TVariables>): Promise<TData> {
  if (!hasShopifyCredentials) {
    throw new Error("Shopify credentials are not configured.");
  }

  const response = await fetch(getShopifyEndpoint(), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": env.shopifyStorefrontAccessToken
    },
    body: JSON.stringify({
      query,
      variables
    }),
    next: {
      revalidate
    }
  });

  if (!response.ok) {
    throw new Error(`Shopify request failed (${response.status} ${response.statusText}).`);
  }

  const payload = (await response.json()) as ShopifyResponse<TData>;

  if (payload.errors && payload.errors.length > 0) {
    const message = payload.errors.map((error) => error.message).join("; ");
    throw new Error(`Shopify GraphQL errors: ${message}`);
  }

  if (!payload.data) {
    throw new Error("Shopify GraphQL response did not include data.");
  }

  return payload.data;
}
