import { StudentDetailView } from "./view";

export default async function StudentDetailPage({
  params,
}: {
  params: Promise<{ id: string; uid: string }>;
}) {
  const { id, uid } = await params;
  return <StudentDetailView classroomId={id} userId={uid} />;
}
