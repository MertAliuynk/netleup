import { TopicView } from "./view";

export default async function TopicPage({
  params,
}: {
  params: Promise<{ subject: string; topic: string }>;
}) {
  const { subject, topic } = await params;
  return <TopicView subjectSlug={subject} topicSlug={topic} />;
}
