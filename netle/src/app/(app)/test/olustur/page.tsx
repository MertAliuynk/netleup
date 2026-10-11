import type { Metadata } from "next";
import { Suspense } from "react";

import { CreateTestView } from "./view";

export const metadata: Metadata = { title: "Test oluştur" };

export default function CreateTestPage() {
  return (
    <Suspense>
      <CreateTestView />
    </Suspense>
  );
}
