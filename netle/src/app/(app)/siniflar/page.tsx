import type { Metadata } from "next";

import { getSession } from "~/server/better-auth/server";
import { db } from "~/server/db";
import { StudentClassesView } from "./student-view";
import { TeacherClassesView } from "./teacher-view";

export const metadata: Metadata = { title: "Sınıflarım" };

export default async function ClassesPage() {
  const session = await getSession();
  const user = session
    ? await db.user.findUnique({ where: { id: session.user.id }, select: { role: true } })
    : null;
  return user?.role === "teacher" ? <TeacherClassesView /> : <StudentClassesView />;
}
