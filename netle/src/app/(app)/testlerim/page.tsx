import type { Metadata } from "next";

import { TestsView } from "./view";

export const metadata: Metadata = { title: "Testlerim" };

export default function TestsPage() {
  return <TestsView />;
}
