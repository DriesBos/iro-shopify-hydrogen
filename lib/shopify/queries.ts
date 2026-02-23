export const FEATURED_COLLECTIONS_QUERY = /* GraphQL */ `
  query FeaturedCollections($first: Int!, $language: LanguageCode) @inContext(language: $language) {
    collections(first: $first, sortKey: UPDATED_AT, reverse: true) {
      edges {
        node {
          id
          handle
          title
          description
          image {
            url
            altText
          }
        }
      }
    }
  }
`;
