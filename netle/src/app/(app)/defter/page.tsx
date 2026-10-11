import type { Metadata } from "next";

import { NotebookView } from "./view";

export const metadata: Metadata = { title: "Yanlış defteri" };

export default function NotebookPage() {
  return <NotebookView />;
}
