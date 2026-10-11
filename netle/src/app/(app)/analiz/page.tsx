import type { Metadata } from "next";

import { AnalysisView } from "./view";

export const metadata: Metadata = { title: "Analiz" };

export default function AnalysisPage() {
  return <AnalysisView />;
}
