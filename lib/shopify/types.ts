export type ShopifyCollection = {
  id: string;
  handle: string;
  title: string;
  description: string;
  imageUrl: string | null;
  imageAltText: string | null;
};

export type FeaturedCollectionsQueryResult = {
  collections: {
    edges: Array<{
      node: {
        id: string;
        handle: string;
        title: string;
        description: string;
        image: {
          url: string;
          altText: string | null;
        } | null;
      };
    }>;
  };
};
