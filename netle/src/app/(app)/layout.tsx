import { redirect } from "next/navigation";

import { AppShell } from "~/components/app-shell";
import { getSession } from "~/server/better-auth/server";
import { db } from "~/server/db";

// Kişisel sayfalar arama motorlarına kapalı
export const metadata = { robots: { index: false, follow: false } };

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (!session?.user) redirect("/giris");

  const user = await db.user.findUnique({
    where: { id: session.user.id },
    select: { name: true, email: true, role: true },
  });
  if (!user) redirect("/giris");

  return <AppShell user={user}>{children}</AppShell>;
}
