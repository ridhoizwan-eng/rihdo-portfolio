import type { Metadata, Viewport } from "next";
import { Providers } from "@/components/providers/Providers";
import { profile } from "@/data/profile";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://rihdoizwan.vercel.app"),
  title: {
    default: `${profile.name} — Desainer Grafis`,
    template: `%s — ${profile.name}`,
  },
  description: profile.bio.id,
  keywords: ["desainer grafis Jambi", "poster competition", "infografis", "Muhammad Rihdo Izwan", "graphic designer", "Universitas Jambi"],
  authors: [{ name: profile.name }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    title: `${profile.name} — Desainer Grafis`,
    description: profile.tagline.id,
    siteName: profile.name,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
