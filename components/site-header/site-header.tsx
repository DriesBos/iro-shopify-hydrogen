import Link from "next/link";
import { defaultLocale, supportedLocales, type Locale } from "@/lib/i18n";
import styles from "./site-header.module.sass";

type SiteHeaderProps = {
  locale: Locale;
};

export function SiteHeader({ locale }: SiteHeaderProps) {
  return (
    <header className={styles["site-header"]}>
      <Link href={`/${defaultLocale}`} className={styles["site-header__brand"]}>
        Iro
      </Link>
      <nav className={styles["site-header__links"]} aria-label="Primary">
        <Link href={`/${locale}`} className={styles["site-header__link"]}>
          Home
        </Link>
        <a className={styles["site-header__link"]} href="#">
          Collections
        </a>
        <a className={styles["site-header__link"]} href="#">
          Cart
        </a>
      </nav>
      <div className={styles["site-header__locale"]} aria-label="Language">
        {supportedLocales.map((item) => (
          <Link
            key={item}
            href={`/${item}`}
            className={styles["site-header__locale-link"]}
            data-active={item === locale}
          >
            {item.toUpperCase()}
          </Link>
        ))}
      </div>
    </header>
  );
}
