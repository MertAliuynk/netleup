import type { MetadataRoute } from "next";

import { getPublicSubjects } from "~/server/public-content";
import { abs, subjectPath, topicPath } from "~/lib/seo";

// Her istekte sunucuda çizilir: build sırasında veritabanı gerekmez
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const subjects = await getPublicSubjects();
  const now = new Date();
  return [
    { url: abs("/"), lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: abs("/konu-anlatimi"), lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    ...subjects.map((s) => ({
      url: abs(subjectPath(s.slug)),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    // Sadece kontrol edilmiş anlatımı olan konular (diğerleri noindex)
    ...subjects.flatMap((s) =>
      s.topics
        .filter((t) => t.indexable)
        .map((t) => ({
          url: abs(topicPath(s.slug, t.slug)),
          lastModified: t.updatedAt,
          changeFrequency: "monthly" as const,
          priority: 0.7,
        })),
    ),
    { url: abs("/kayit"), changeFrequency: "yearly", priority: 0.4 },
    { url: abs("/gizlilik"), changeFrequency: "yearly", priority: 0.2 },
    { url: abs("/kullanim-sartlari"), changeFrequency: "yearly", priority: 0.2 },
  ];
}
