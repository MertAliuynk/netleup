import { redirect } from "next/navigation";

import { Logo } from "~/components/logo";
import { getSession } from "~/server/better-auth/server";

const PLAN: Array<[string, boolean]> = [
  ["Türev konu anlatımını oku", true],
  ["Türevden 10 soru çöz", true],
  ["Yanlış defterine bak", true],
  ["Paragraf: 20 soru", false],
  ["Akşam TYT denemesi", false],
];

export default async function AuthLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (session?.user) redirect("/panel");

  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_1.05fr]">
      <div className="flex flex-col px-4 py-6 sm:px-10">
        <Logo />
        <div className="flex flex-1 items-center justify-center py-12">
          <div className="w-full max-w-[400px]">{children}</div>
        </div>
      </div>

      <aside className="relative hidden items-center justify-center overflow-hidden border-l border-line bg-paper-2 p-14 lg:flex">
        <div className="w-full max-w-md">
          <h2 className="text-[30px] leading-tight font-extrabold tracking-tight">
            Her gün biraz.
            <br />
            Her gün bir öncekinden <span className="marker">iyi</span>.
          </h2>

          <div className="notebook-paper mt-10 -rotate-[1.5deg] rounded-2xl border border-line py-6 pr-6 pl-16 shadow-[0_18px_40px_-24px_rgba(26,30,41,0.45)]">
            <p className="font-hand text-[30px] leading-none text-pen">Bugünün planı</p>
            <ul className="mt-4 space-y-2.5">
              {PLAN.map(([item, done]) => (
                <li key={item} className={done ? "is-done flex items-center gap-3" : "flex items-center gap-3"}>
                  <svg viewBox="0 0 32 32" className="size-6 shrink-0" aria-hidden>
                    <path
                      d="M5 6.5 C 11 5.2, 21 5.6, 27 6 C 27.4 12, 26.8 20, 27.2 26.5 C 20 27.2, 12 26.6, 5.4 27 C 4.8 20, 5.3 12, 5 6.5 Z"
                      fill="none"
                      className="stroke-ink-3"
                      strokeWidth={1.8}
                    />
                    {done && <path d="M9 16.5 L 14 22 L 25.5 7.5" fill="none" className="stroke-ok" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />}
                  </svg>
                  <span className={done ? "font-hand text-[23px] leading-none text-ink-3 line-through decoration-pen decoration-2" : "font-hand text-[23px] leading-none text-ink"}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-8 text-[15px] text-ink-2">
            Konu anlatımları, sınırsız soru, yanlış defteri ve deneme sınavları tek yerde. Ne çalışacağını sen seç ya da
            eksiklerine göre biz önerelim.
          </p>
        </div>
      </aside>
    </div>
  );
}
