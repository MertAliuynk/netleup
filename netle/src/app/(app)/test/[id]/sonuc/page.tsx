import type { Metadata } from "next";

import { ResultView } from "./view";

export const metadata: Metadata = { title: "Test sonucu" };

export default async function ResultPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ResultView testId={id} />;
}
