import type { Metadata } from "next";
import { DM_Sans, Archivo } from "next/font/google";
import "./globals.css";
import { GalleryHeader } from "@/components/GalleryHeader";
import { GalleryFooter } from "@/components/GalleryFooter";
import { siteName, siteUrl } from "@/lib/site";

const dm = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const archivo = Archivo({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} — Contemporary Art`,
    template: `%s · ${siteName}`,
  },
  description:
    "The Bauhaus Gallery presents contemporary artists working in painting, sculpture, and installation — exhibitions, events, and visiting information.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName,
    title: siteName,
    description:
      "Contemporary art gallery — exhibitions, artists, and public programs.",
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description:
      "Contemporary art gallery — exhibitions, artists, and public programs.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${dm.variable} ${archivo.variable} flex min-h-screen flex-col font-sans antialiased`}
      >
        <GalleryHeader />
        <main className="flex-1">{children}</main>
        <GalleryFooter />
      </body>
    </html>
  );
}
