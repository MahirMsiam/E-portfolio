import "@/app/styles/globals.css";
import Script from "next/script";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { incognito } from "./assets/font/font";
import { gitlabmono } from "./assets/font/font";
import Navbar from "./components/global/Navbar";
import Footer from "./components/global/Footer";
import { Providers } from "./providers";
import { site } from "./data/site";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--inter",
});

const title = `${site.name} | Portfolio`;

// No root-level canonical: child pages would inherit it and all point at the home page.
export const metadata: Metadata = {
  title: {
    default: title,
    template: `%s | ${site.name}`,
  },
  metadataBase: new URL(site.url),
  description: site.description,
  openGraph: {
    title,
    url: site.url,
    siteName: site.name,
    locale: "en-US",
    type: "website",
    description: site.description,
    images: site.ogImage,
  },
};

const umamiId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${incognito.variable} ${inter.className} ${inter.variable} ${gitlabmono.variable} dark:bg-zinc-900 bg-white dark:text-white text-zinc-700`}
      >
        <Providers>
          <Navbar />
          {children}
          <Footer />
        </Providers>
        {umamiId && (
          <Script
            defer
            src="https://cloud.umami.is/script.js"
            data-website-id={umamiId}
          />
        )}
      </body>
    </html>
  );
}
