import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { SiteDataProvider } from "@/lib/siteDataContext";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Toaster } from "sonner";
import siteData from "@/data/site-data.json";

const fraunces = Fraunces({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF7F2" },
    { media: "(prefers-color-scheme: dark)", color: "#161311" },
  ],
};

export const metadata: Metadata = {
  title: {
    default: `${siteData.content.common.websiteTitle} — ${siteData.content.common.tagline}`,
    template: `%s | ${siteData.content.common.websiteTitle}`,
  },
  description: siteData.content.common.shortDescription,
  keywords: [
    "shoes",
    "artisan footwear",
    "running sneakers",
    "leather sandals",
    "chelsea boots",
    "comfortable slip ons",
  ],
  authors: [{ name: siteData.content.common.websiteTitle }],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: siteData.content.common.websiteTitle,
    description: siteData.content.common.shortDescription,
    siteName: siteData.content.common.websiteTitle,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-background text-foreground font-sans"
      >
        <SiteDataProvider>
          <Providers>
            <Navbar />
            <main>{children}</main>
            <Footer />
          </Providers>
        </SiteDataProvider>
      </body>
    </html>
  );
}
