import type { Metadata } from "next";
import "./globals.css";
import { AppShell } from "@/components/layout/AppShell";

export const metadata: Metadata = {
  title: {
    default: "Boutique Name | Online kolekcija",
    template: "%s | Boutique Name",
  },
  description:
    "Boutique Name - online kolekcija odjeće, rezervacije proizvoda i kontakt informacije.",
  keywords: [
    "Boutique Name",
    "butik",
    "ženska odjeća",
    "elegantna moda",
    "svečana moda",
    "haljine",
    "kompleti",
    "boutique",
  ],
  openGraph: {
    title: "Boutique Name",
    description:
      "Online kolekcija odjeće, rezervacije proizvoda i informacije o butiku.",
    type: "website",
    locale: "bs_BA",
    siteName: "Boutique Name",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bs">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
