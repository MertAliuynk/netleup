import { redirect } from "next/navigation";

import { getSession } from "~/server/better-auth/server";

// Kişisel sayfalar arama motorlarına kapalı
export const metadata = { robots: { index: false, follow: false } };

export default async function FocusLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (!session?.user) redirect("/giris");
  return <div className="min-h-screen bg-paper">{children}</div>;
}
