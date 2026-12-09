import "~/styles/globals.css";
import "katex/dist/katex.min.css";

import { type Metadata, type Viewport } from "next";
import { Caveat, Figtree } from "next/font/google";

import { TRPCReactProvider } from "~/trpc/react";
import { themeInitScript } from "~/components/theme";
import { SITE_NAME, SITE_URL } from "~/lib/seo";

const DESCRIPTION =
  "TYT ve AYT konu anlatımları, sınırsız soru, gerçek formatta deneme sınavları ve eksik konu takibi. Yanlış yaptığında nerede hata yaptığını söyleyen YKS çalışma platformu.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} · YKS konu anlatımı, soru bankası ve deneme`,
    template: `%s · ${SITE_NAME}`,
  },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: ["YKS", "TYT", "AYT", "konu anlatımı", "soru bankası", "deneme sınavı", "türev", "integral", "paragraf"],
  icons: [{ rel: "icon", url: "/favicon.svg", type: "image/svg+xml" }],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: SITE_NAME,
    title: `${SITE_NAME} · YKS'ye hazırlanmanın düzenli yolu`,
    description: DESCRIPTION,
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f4ef" },
    { media: "(prefers-color-scheme: dark)", color: "#111318" },
  ],
};

const figtree = Figtree({
  subsets: ["latin", "latin-ext"],
  variable: "--font-figtree",
});

// Yanlış defterindeki el yazısı notlar için
const caveat = Caveat({
  subsets: ["latin", "latin-ext"],
  variable: "--font-caveat",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr" className={`${figtree.variable} ${caveat.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen font-sans">
        <TRPCReactProvider>{children}</TRPCReactProvider>
      </body>
    </html>
  );
}
