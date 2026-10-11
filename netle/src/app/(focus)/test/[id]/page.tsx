import type { Metadata } from "next";
import { Suspense } from "react";

import { SolveView } from "./solve-view";

export const metadata: Metadata = { title: "Test" };

export default async function SolvePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <Suspense>
      <SolveView testId={id} />
    </Suspense>
  );
}
