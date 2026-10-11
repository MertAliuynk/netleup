import type { Metadata } from "next";

import { ExamView } from "./exam-view";

export const metadata: Metadata = { title: "Deneme" };

export default async function ExamPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ExamView testId={id} />;
}
