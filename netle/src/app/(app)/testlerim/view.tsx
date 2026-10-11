"use client";

import Link from "next/link";
import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

import { api } from "~/trpc/react";
import { EmptyState, PageHeader, Skeleton } from "~/components/ui";
import { cn, formatDateTime, formatNet } from "~/lib/utils";

const MODE_LABEL: Record<string, string> = {
  topic: "Konu testi",
  custom: "Karma",
  weak: "Eksik konular",
  exam: "Deneme",
  notebook: "Defter tekrarı",
  assignment: "Ödev",
};

export function TestsView() {
  const utils = api.useUtils();
  const { data } = api.test.list.useQuery();
  const [filter, setFilter] = useState<"all" | "active" | "finished">("all");
  const remove = api.test.remove.useMutation({
    onSuccess: () => {
      void utils.test.list.invalidate();
      void utils.stats.invalidate();
    },
  });

  const rows = (data ?? []).filter((t) => filter === "all" || t.status === filter);

  return (
    <>
      <PageHeader
        title="Testlerim"
        description="Çözdüğün ve yarım bıraktığın bütün testler."
        actions={
          <Link href="/test/olustur" className="btn btn-primary">
            <Plus className="size-4" strokeWidth={3} />
            Yeni test
          </Link>
        }
      />

      <div className="mb-4 inline-flex rounded-xl border border-line bg-surface p-1">
        {(
          [
            ["all", "Tümü"],
            ["active", "Devam eden"],
            ["finished", "Biten"],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            onClick={() => setFilter(k)}
            className={cn(
              "h-8 rounded-lg px-3 text-sm font-bold transition",
              filter === k ? "bg-ink text-paper" : "text-ink-2 hover:text-ink",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {!data ? (
        <Skeleton className="h-96" />
      ) : rows.length === 0 ? (
        <EmptyState
          title={data.length === 0 ? "Henüz test çözmedin" : "Bu filtrede test yok"}
          action={
            data.length === 0 && (
              <Link href="/test/olustur" className="btn btn-primary btn-sm">
                İlk testini oluştur
              </Link>
            )
          }
        />
      ) : (
        <div className="card overflow-hidden">
          <div className="hidden grid-cols-[1fr_110px_150px_80px_40px] gap-4 border-b border-line bg-paper px-5 py-2.5 text-xs font-bold tracking-wide text-ink-3 uppercase md:grid">
            <span>Test</span>
            <span>Durum</span>
            <span>D / Y / B</span>
            <span className="text-right">Net</span>
            <span />
          </div>
          <div className="divide-y divide-line">
            {rows.map((t) => {
              const active = t.status === "active";
              return (
                <div
                  key={t.id}
                  className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 px-5 py-3.5 hover:bg-paper md:grid-cols-[1fr_110px_150px_80px_40px]"
                >
                  <Link href={active ? `${t.kind === "exam" ? "/deneme" : "/test"}/${t.id}` : `/test/${t.id}/sonuc`} className="min-w-0">
                    <div className="truncate font-semibold hover:underline">{t.title}</div>
                    <div className="text-xs text-ink-3">
                      {formatDateTime(t.createdAt)} · {MODE_LABEL[t.mode] ?? t.mode} · {t.total} soru
                    </div>
                  </Link>
                  <div className="order-last col-span-2 md:order-none md:col-span-1">
                    {active ? (
                      <Link
                        href={`${t.kind === "exam" ? "/deneme" : "/test"}/${t.id}`}
                        className="chip border-marker bg-marker-soft text-ink hover:brightness-95"
                      >
                        Devam et · {t.answered}/{t.total}
                      </Link>
                    ) : (
                      <span className="chip">Bitti</span>
                    )}
                  </div>
                  <div className="hidden text-sm font-semibold md:block">
                    <span className="text-ok">{t.correct}</span>
                    <span className="text-ink-3"> / </span>
                    <span className="text-bad">{t.wrong}</span>
                    <span className="text-ink-3"> / </span>
                    <span className="text-ink-2">{t.blank}</span>
                  </div>
                  <div className="text-right font-extrabold">{formatNet(t.net)}</div>
                  <button
                    onClick={() => {
                      if (confirm("Bu testi silmek istediğine emin misin? İstatistiklerinden de çıkarılır."))
                        remove.mutate({ id: t.id });
                    }}
                    className="hidden justify-self-end rounded-lg p-2 text-ink-3 hover:bg-bad-soft hover:text-bad md:block"
                    aria-label="Testi sil"
                    title="Testi sil"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}
