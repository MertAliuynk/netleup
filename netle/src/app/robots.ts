import type { MetadataRoute } from "next";

import { abs } from "~/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Kişisel sayfalar ve yönetim arama motorlarına kapalı
      disallow: [
        "/api/",
        "/panel",
        "/dersler",
        "/test",
        "/deneme",
        "/defter",
        "/testlerim",
        "/analiz",
        "/siniflar",
        "/ayarlar",
        "/yonetim",
        "/giris",
      ],
    },
    sitemap: abs("/sitemap.xml"),
  };
}
