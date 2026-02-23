import Link from "next/link";
import { defaultLocale } from "@/lib/i18n";

export default function NotFound() {
  return (
    <main style={{ padding: "2rem", fontFamily: "IBM Plex Sans, sans-serif" }}>
      <h1 style={{ marginTop: 0 }}>Page not found</h1>
      <p>The requested route does not exist.</p>
      <Link href={`/${defaultLocale}`}>Go back home</Link>
    </main>
  );
}
