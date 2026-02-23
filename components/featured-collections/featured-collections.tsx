import Link from "next/link";
import type { ShopifyCollection } from "@/lib/shopify/types";
import styles from "./featured-collections.module.sass";

type FeaturedCollectionsProps = {
  collections: ShopifyCollection[];
};

export function FeaturedCollections({ collections }: FeaturedCollectionsProps) {
  if (collections.length === 0) {
    return (
      <section className={styles["featured"]}>
        <h2 className={styles["featured__title"]}>Featured collections</h2>
        <p className={styles["featured__empty"]}>
          Add Shopify credentials in your local `.env` to load real catalog data.
        </p>
      </section>
    );
  }

  return (
    <section className={styles["featured"]}>
      <h2 className={styles["featured__title"]}>Featured collections</h2>
      <div className={styles["featured__grid"]}>
        {collections.map((collection) => (
          <article key={collection.id} className={styles["collection-card"]}>
            <div
              className={styles["collection-card__media"]}
              style={{
                backgroundImage: collection.imageUrl
                  ? `linear-gradient(120deg, rgba(15, 23, 42, 0.08), rgba(15, 23, 42, 0.35)), url(${collection.imageUrl})`
                  : undefined
              }}
            />
            <div className={styles["collection-card__body"]}>
              <h3 className={styles["collection-card__title"]}>{collection.title}</h3>
              <p className={styles["collection-card__copy"]}>{collection.description || "One-of-one edit"}</p>
              <Link href={`/#${collection.handle}`} className={styles["collection-card__link"]}>
                Explore
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
