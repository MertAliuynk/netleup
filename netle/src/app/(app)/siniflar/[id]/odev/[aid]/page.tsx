import { AssignmentDetailView } from "./view";

export default async function AssignmentDetailPage({
  params,
}: {
  params: Promise<{ id: string; aid: string }>;
}) {
  const { aid } = await params;
  return <AssignmentDetailView id={aid} />;
}
