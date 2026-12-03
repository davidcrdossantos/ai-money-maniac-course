import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { UtmCapture } from "@/components/utm-capture";
import { courseConfig } from "@/lib/course-config";

const inter = Inter({ subsets: ["latin"] });

export const dynamic = "force-dynamic";

const SITE_DESCRIPTION =
  "Practical AI builds you can actually sell, with the real cost, what needed fixing and what David would charge. Plus honest tool verdicts and a free build kit.";

export const metadata: Metadata = {
  metadataBase: new URL(courseConfig.siteUrl),
  title: {
    default: "AI Money Maniac: AI builds you can actually sell",
    template: "%s | AI Money Maniac",
  },
  description: SITE_DESCRIPTION,
  applicationName: "AI Money Maniac",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    siteName: "AI Money Maniac",
    locale: "en_US",
    title: "AI Money Maniac: AI builds you can actually sell",
    description: SITE_DESCRIPTION,
    images: [{ url: "/og-image.png", alt: "AI Money Maniac" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Money Maniac: AI builds you can actually sell",
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <script src="https://apps.abacus.ai/chatllm/appllm-lib.js"></script>
        {/* Google Analytics */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-4MDV9WWY12"></script>
        <script dangerouslySetInnerHTML={{ __html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-4MDV9WWY12');
        `}} />
      </head>
      <body className={`${inter.className} bg-gray-900 text-white antialiased`}>
        <Providers>
          <UtmCapture />
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1 pt-16">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
