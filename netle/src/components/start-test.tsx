"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { api } from "~/trpc/react";
import { cn } from "~/lib/utils";
import { Spinner } from "~/components/ui";

const MESSAGES = [
  "Havuzda daha önce görmediğin sorular aranıyor",
  "Eksik kalan sorular senin için hazırlanıyor",
  "Her soru ayrıca çözülerek kontrol ediliyor",
  "Şıklar karıştırılıyor",
  "Neredeyse hazır",
];

export function PreparingOverlay() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => Math.min(x + 1, MESSAGES.length - 1)), 6000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-paper/90 px-6 backdrop-blur-sm">
      <div className="card animate-rise w-full max-w-sm p-7 text-center">
        <Spinner className="size-7 text-brand" />
        <h2 className="mt-4 text-lg font-extrabold">Test hazırlanıyor</h2>
        <p className="mt-1.5 text-sm text-ink-2">{MESSAGES[i]}…</p>
        <p className="mt-4 text-xs text-ink-3">
          Yeni soru üretilmesi gerekiyorsa bu bir dakika kadar sürebilir.
        </p>
      </div>
    </div>
  );
}

type Mutation = {
  isPending: boolean;
  error: { message: string } | null;
};

function useGoToTest() {
  const router = useRouter();
  const utils = api.useUtils();
  return (r: { testId: string; reused: number }) => {
    void utils.stats.invalidate();
    void utils.test.list.invalidate();
    // Havuzda yeni soru kalmadıysa test ekranı öğrenciyi bilgilendirsin.
    router.push(r.reused > 0 ? `/test/${r.testId}?tekrar=${r.reused}` : `/test/${r.testId}`);
  };
}

export function useCreateTest() {
  const go = useGoToTest();
  return api.test.create.useMutation({ onSuccess: go });
}

export function useCreateWeakTest() {
  const go = useGoToTest();
  return api.test.createWeak.useMutation({ onSuccess: go });
}

export function useCreateMistakesTest() {
  const go = useGoToTest();
  return api.test.createFromMistakes.useMutation({ onSuccess: go });
}

/** Mutasyon çalışırken tam ekran "hazırlanıyor" katmanı gösterir. */
export function MutationOverlay({ m }: { m: Mutation }) {
  return m.isPending ? <PreparingOverlay /> : null;
}

export function StartTopicTestButton({
  topicId,
  count = 10,
  className,
  children,
}: {
  topicId: string;
  count?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const m = useCreateTest();
  return (
    <>
      <MutationOverlay m={m} />
      <button
        className={cn("btn", className)}
        disabled={m.isPending}
        onClick={() => m.mutate({ topicIds: [topicId], count })}
      >
        {children}
      </button>
      {m.error && <p className="mt-2 text-sm font-medium text-bad">{m.error.message}</p>}
    </>
  );
}

export function StartWeakTestButton({
  count = 20,
  className,
  children,
}: {
  count?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const m = useCreateWeakTest();
  return (
    <>
      <MutationOverlay m={m} />
      <button
        className={cn("btn", className)}
        disabled={m.isPending}
        onClick={() => m.mutate({ count })}
      >
        {children}
      </button>
      {m.error && <p className="mt-2 text-sm font-medium text-bad">{m.error.message}</p>}
    </>
  );
}
