import type { Metadata } from "next";

import { SubjectsView } from "./view";

export const metadata: Metadata = { title: "Dersler" };

export default function SubjectsPage() {
  return <SubjectsView />;
}
