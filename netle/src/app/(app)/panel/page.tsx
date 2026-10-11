import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { getSession } from "~/server/better-auth/server";
import { db } from "~/server/db";
import { DashboardView } from "./view";

export const metadata: Metadata = { title: "Panel" };

export default async function DashboardPage() {
  const session = await getSession();
  if (session) {
    const u = await db.user.findUnique({ where: { id: session.user.id }, select: { role: true } });
    // Öğretmenin ana sayfası sınıfları
    if (u?.role === "teacher") redirect("/siniflar");
  }
  return <DashboardView />;
}
