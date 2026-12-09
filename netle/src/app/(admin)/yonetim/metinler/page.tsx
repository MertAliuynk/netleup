"use client";

import Link from "next/link";
import { useState } from "react";
import { Plus, Search } from "lucide-react";

import { api } from "~/trpc/react";
import { InlineMarkdown } from "~/components/markdown";
import { EmptyState, Skeleton } from "~/components/ui";
import { formatDateTime } from "~/lib/utils";

export default function PassagesPage() {
  const [search, setSearch] = useState("");
  const { data } = api.admin.passages.useQuery({ search: search || undefined });
  return (
    <>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-extrabold tracking-tight">Ortak metinler</h1>
          <p className="max-w-2xl text-sm text-ink-3">
            Birden fazla sorunun kullandığı paragraf, şiir, tablo ya da grafikler. Bir metni düzenlediğinde ona bağlı bütün
            sorularda güncellenir.
          </p>
        </div>
        <Link href="/yonetim/metinler/yeni" className="btn btn-primary">
          <Plus className="size-4" strokeWidth={3} />
          Yeni metin
        </Link>
      </div>
      <div className="relative mb-4 max-w-md">
        <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-3" />
        <input className="input pl-9" placeholder="Başlık veya metin içinde ara" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      {!data ? (
        <Skeleton className="h-64" />
      ) : data.length === 0 ? (
        <EmptyState title="Henüz ortak metin yok" />
      ) : (
        <div className="card divide-y divide-line">
          {data.map((p) => (
            <Link key={p.id} href={`/yonetim/metinler/${p.id}`} className="block px-5 py-3.5 hover:bg-paper">
              <div className="flex justify-between gap-3">
                <span className="font-bold">{p.title}</span>
                <span className="shrink-0 text-sm text-ink-3">
                  {p.questionCount} soru · {formatDateTime(p.updatedAt)}
                </span>
              </div>
              <div className="mt-0.5 line-clamp-1 text-sm text-ink-2">
                <InlineMarkdown>{p.excerpt}</InlineMarkdown>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
