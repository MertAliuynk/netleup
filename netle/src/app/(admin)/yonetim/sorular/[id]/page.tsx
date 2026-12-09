import { EditQuestionView } from "./view";

export const metadata = { title: "Soru düzenle" };

export default async function EditQuestionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <EditQuestionView id={id} />;
}
