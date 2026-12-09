// Editör formunun şekli. Hem sunucu sayfası (yeni soru) hem istemci editörü kullandığı için
// "use client" dosyasının dışında durur.

import type { QuestionStatus, QuestionType } from "~/lib/question-meta";

export type EditorForm = {
  subjectId: string;
  topicId: string;
  type: QuestionType;
  passageMode: "none" | "shared";
  passage: { id: string; title: string; body: string } | null;
  stem: string;
  options: string[];
  correctIndex: number;
  distractors: string[];
  solution: string;
  altSolution: string;
  outcome: string;
  difficulty: number;
  tags: string[];
  sourceNote: string;
  editorNote: string;
  status: QuestionStatus;
};

export function emptyForm(partial?: Partial<EditorForm>): EditorForm {
  return {
    subjectId: "",
    topicId: "",
    type: "standard",
    passageMode: "none",
    passage: null,
    stem: "",
    options: ["", "", "", "", ""],
    correctIndex: 0,
    distractors: ["", "", "", "", ""],
    solution: "",
    altSolution: "",
    outcome: "",
    difficulty: 2,
    tags: [],
    sourceNote: "",
    editorNote: "",
    status: "draft",
    ...partial,
  };
}
