import { Suspense } from "react";

import { QuestionListView } from "./view";

export const metadata = { title: "Sorular" };

export default function QuestionListPage() {
  return (
    <Suspense>
      <QuestionListView />
    </Suspense>
  );
}
