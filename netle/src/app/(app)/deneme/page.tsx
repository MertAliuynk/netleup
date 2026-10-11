import type { Metadata } from "next";

import { ExamCatalogView } from "./view";

export const metadata: Metadata = { title: "Deneme sınavı" };

export default function ExamCatalogPage() {
  return <ExamCatalogView />;
}
