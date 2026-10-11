import { redirect } from "next/navigation";
import { Check } from "lucide-react";

import { Logo } from "~/components/logo";
import { getSession } from "~/server/better-auth/server";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (session?.user) redirect("/panel");

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col px-4 py-6 sm:px-10">
        <Logo />
        <div className="flex flex-1 items-center justify-center py-12">
          <div className="w-full max-w-[400px]">{children}</div>
        </div>
      </div>

      <aside className="relative hidden overflow-hidden bg-brand lg:flex lg:flex-col lg:justify-between lg:p-14">
        <div className="max-w-md text-white">
          <h2 className="text-[34px] leading-tight font-extrabold tracking-tight">
            Bugün ne çalışacağını düşünme.{" "}
            <span className="text-marker">Netle senin için seçer.</span>
          </h2>
          <ul className="mt-8 space-y-3.5 text-[17px] text-white/85">
            {[
              "Her konudan sınırsız, tekrarsız soru",
              "Yanlışlarında nerede hata yaptığının açıklaması",
              "Eksik konularına göre hazırlanan testler",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <Check className="mt-0.5 size-5 shrink-0 text-marker" strokeWidth={3} />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mt-12 max-w-md rounded-2xl bg-surface p-5 text-ink">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-ink-3">Bugünkü hedefin</div>
              <div className="mt-0.5 text-2xl font-extrabold">32 / 40 soru</div>
            </div>
            <div className="rounded-xl bg-marker-soft px-3 py-1.5 text-sm font-bold">
              6 gün seri
            </div>
          </div>
          <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-paper-2">
            <div className="h-full w-4/5 rounded-full bg-ok" />
          </div>
          <div className="mt-2 text-xs text-ink-3">Örnek görünüm</div>
        </div>
      </aside>
    </div>
  );
}
