import "~/styles/globals.css";
import "katex/dist/katex.min.css";

import { type Metadata } from "next";
import { Caveat, Figtree } from "next/font/google";

import { TRPCReactProvider } from "~/trpc/react";
import { themeInitScript } from "~/components/theme";

export const metadata: Metadata = {
  title: {
    default: "Netle · YKS için akıllı soru bankası",
    template: "%s · Netle",
  },
  description:
    "Çözdüğün her soruyu takip eden, eksik konularını bulan ve o konulardan sana yepyeni sorular hazırlayan YKS çalışma platformu.",
  icons: [{ rel: "icon", url: "/favicon.svg" }],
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
