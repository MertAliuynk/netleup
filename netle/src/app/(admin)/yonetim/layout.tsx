import { redirect } from "next/navigation";

import { getSession } from "~/server/better-auth/server";
import { db } from "~/server/db";
import { AdminShell } from "./_components/admin-shell";

export const metadata = {
  title: { default: "Yönetim", template: "%s · Yönetim · NetleUp" },
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session?.user) redirect("/giris");
  const user = await db.user.findUnique({
    where: { id: session.user.id },
    select: { name: true, role: true },
  });
  if (user?.role !== "admin") redirect("/panel");

  const openReports = await db.questionReport.count({ where: { status: "open" } });
  return (
    <AdminShell name={user.name} openReports={openReports}>
      {children}
    </AdminShell>
  );
}
