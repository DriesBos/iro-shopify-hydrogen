import type { Metadata } from "next";
import "@/styles/globals.sass";

export const metadata: Metadata = {
  title: "Iro",
  description: "Headless Shopify storefront for one-of-one recycled kimono pieces."
};

type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
