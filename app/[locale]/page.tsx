import { notFound } from "next/navigation";
import { FeaturedCollections } from "@/components/featured-collections/featured-collections";
import { SiteHeader } from "@/components/site-header/site-header";
import { isSupportedLocale, type Locale } from "@/lib/i18n";
import { getFeaturedCollections } from "@/lib/shopify/operations";
import styles from "./page.module.sass";

type LocalePageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export const revalidate = 300;

export default async function LocalePage({ params }: LocalePageProps) {
  const { locale } = await params;

  if (!isSupportedLocale(locale)) {
    notFound();
  }

  const featuredCollections = await getFeaturedCollections(locale as Locale);

  return (
    <main className={styles["home"]}>
      <SiteHeader locale={locale as Locale} />
      <section className={styles["home__hero"]}>
        <p className={styles["home__eyebrow"]}>Iro</p>
        <h1 className={styles["home__title"]}>One-of-one recycled kimono pieces</h1>
        <p className={styles["home__subtitle"]}>
          Crafted from rescued textiles, sold as unique pieces with global checkout.
        </p>
      </section>
      <FeaturedCollections collections={featuredCollections} />
    </main>
  );
}
