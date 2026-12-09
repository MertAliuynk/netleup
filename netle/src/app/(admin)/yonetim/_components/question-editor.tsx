"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { AlertTriangle, ArrowDownWideNarrow, Check, CircleAlert, ExternalLink, Search, Wand2 } from "lucide-react";

import { api } from "~/trpc/react";
import { InlineMarkdown, Markdown } from "~/components/markdown";
import { ErrorBox, Spinner } from "~/components/ui";
import { cn, LETTERS } from "~/lib/utils";
import {
  findUnformattedNegatives,
  formatNegatives,
  QUESTION_TYPES,
  STATUS_LABEL,
  TAGS,
  TOPIC_TEMPLATES,
  typeDef,
  type QuestionStatus,
  type QuestionType,
  type TopicTemplate,
} from "~/lib/question-meta";
import { defaultGroup } from "~/lib/formula-palette";
import { RichEditorProvider, RichTextarea, Toolbar } from "./rich-editor";
import { QuestionPreview } from "./question-preview";
import type { EditorForm } from "./editor-form";

function Section({
  n,
  title,
  aside,
  children,
}: {
  n: number;
  title: string;
  aside?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="card p-5 sm:p-6">
      <div className="mb-4 flex items-center gap-3">
        <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-ink text-sm font-extrabold text-paper">
          {n}
        </span>
        <h2 className="flex-1 text-[17px] font-extrabold">{title}</h2>
        {aside}
      </div>
      {children}
    </section>
  );
}

function parseNumber(s: string) {
  const t = s.replace(/\$/g, "").replace(/\{,\}/g, ".").replace(/,/g, ".").replace(/\s/g, "").replace(/−/g, "-");
  return /^-?\d+(\.\d+)?$/.test(t) ? Number(t) : null;
}

export function QuestionEditor({
  id,
  code,
  initial,
}: {
  id?: string;
  code?: string | null;
  initial: EditorForm;
}) {
  const router = useRouter();
  const utils = api.useUtils();
  const tree = api.admin.tree.useQuery();
  const [form, setForm] = useState<EditorForm>(initial);
  const [savedJson, setSavedJson] = useState(() => JSON.stringify(initial));
  const [formulaErrors, setFormulaErrors] = useState(0);
  const [message, setMessage] = useState<string | null>(null);
  const dirty = JSON.stringify(form) !== savedJson;

  const update = useCallback((patch: Partial<EditorForm>) => setForm((f) => ({ ...f, ...patch })), []);
  const setOption = useCallback(
    (i: number, v: string) => setForm((f) => ({ ...f, options: f.options.map((o, j) => (j === i ? v : o)) })),
    [],
  );
  const setNote = useCallback(
    (i: number, v: string) => setForm((f) => ({ ...f, distractors: f.distractors.map((o, j) => (j === i ? v : o)) })),
    [],
  );

  const subject = tree.data?.find((s) => s.id === form.subjectId);
  const topic = subject?.topics.find((t) => t.id === form.topicId);

  // Kaydedilmemiş değişiklik varken sayfadan çıkmadan önce uyar
  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  // ---------------- Kontroller ----------------
  const errors = useMemo(() => {
    const e: string[] = [];
    if (!form.topicId) e.push("Konu seçilmedi.");
    if (!form.stem.trim() && !form.passage) e.push("Soru kökü boş.");
    form.options.forEach((o, i) => !o.trim() && e.push(`${LETTERS[i]} şıkkı boş.`));
    const filled = form.options.map((o) => o.replace(/\s+/g, " ").trim().toLocaleLowerCase("tr")).filter(Boolean);
    if (new Set(filled).size !== filled.length) e.push("Aynı içerikte iki şık var.");
    if (!form.solution.trim()) e.push("Çözüm yazılmadı.");
    if (form.passageMode === "shared" && !form.passage) e.push("Ortak metin seçilmedi.");
    return e;
  }, [form]);

  const negatives = useMemo(() => findUnformattedNegatives(form.stem), [form.stem]);

  const warnings = useMemo(() => {
    const w: string[] = [];
    const missingNotes = form.options
      .map((_, i) => i)
      .filter((i) => i !== form.correctIndex && !form.distractors[i]?.trim());
    if (missingNotes.length)
      w.push(`${missingNotes.map((i) => LETTERS[i]).join(", ")} şıkkı için hata notu yok. Bu şıkları seçen öğrenci açıklama görmez.`);
    if (formulaErrors > 0) w.push(`${formulaErrors} formül ya da grafikte yazım hatası var (önizlemede kırmızı görünür).`);
    if (!form.outcome.trim()) w.push("Kazanım seçilmedi. Eksik konu analizi daha az isabetli olur.");
    const lens = form.options.map((o) => o.trim().length);
    const others = lens.filter((_, i) => i !== form.correctIndex);
    const avg = others.reduce((a, b) => a + b, 0) / Math.max(1, others.length);
    if (avg > 8 && lens[form.correctIndex]! > avg * 1.6)
      w.push("Doğru şık diğerlerinden belirgin şekilde uzun. Öğrenciler buna göre tahmin edebilir.");
    if (form.type === "premise" && !/(^|\n)\s*I\.\s/.test(form.stem)) w.push("Öncüllü soru seçildi ama kökte I. II. III. satırları yok.");
    if (form.type === "blank" && !(form.stem + (form.passage?.body ?? "")).includes("[["))
      w.push("Boşluk doldurma seçildi ama metinde [[ ]] boşluğu yok.");
    if (form.type === "underline" && !(form.stem + form.options.join("")).includes("++"))
      w.push("Altı çizili soru seçildi ama hiçbir yerde ++sözcük++ yok.");
    if ((form.type === "numbered" || form.type === "punctuation") && !/\{(I|II|III|IV|V)\}/.test(form.stem + (form.passage?.body ?? "")))
      w.push("Numaralı yerler {I}, {II} ile işaretlenmemiş.");
    if (/hepsi|hiçbiri/i.test(form.options.join(" "))) w.push("\"Hepsi / hiçbiri\" şıkları ÖSYM tarzında pek kullanılmaz.");
    if (form.type === "graph" && !(form.stem + (form.passage?.body ?? "")).includes("```grafik"))
      w.push("Fonksiyon grafiği tipi seçildi ama kökte grafik bloğu yok (araç çubuğundaki grafik düğmesi).");
    if (form.type === "visual" && !(form.stem + (form.passage?.body ?? "") + form.options.join("")).includes("!["))
      w.push("Şekilli soru seçildi ama görsel yüklenmemiş.");
    return w;
  }, [form, formulaErrors]);

  // ---------------- Benzer soru kontrolü (yazmayı bitirince) ----------------
  const [dupInput, setDupInput] = useState({ stem: form.stem, options: form.options, passageId: form.passage?.id ?? null });
  useEffect(() => {
    const t = setTimeout(
      () => setDupInput({ stem: form.stem, options: form.options, passageId: form.passage?.id ?? null }),
      700,
    );
    return () => clearTimeout(t);
  }, [form.stem, form.options, form.passage?.id]);
  const dup = api.admin.checkDuplicate.useQuery(
    { id, ...dupInput },
    { enabled: dupInput.stem.trim().length >= 15 },
  );

  // ---------------- Kaydet ----------------
  const save = api.admin.saveQuestion.useMutation();

  async function submit(status: QuestionStatus, andNew = false) {
    setMessage(null);
    const payload = {
      id,
      topicId: form.topicId,
      type: form.type,
      passageId: form.passageMode === "shared" ? (form.passage?.id ?? null) : null,
      stem: form.stem,
      options: form.options,
      correctIndex: form.correctIndex,
      solution: form.solution,
      altSolution: form.altSolution || null,
      distractors: form.distractors,
      outcome: form.outcome || null,
      difficulty: form.difficulty,
      tags: form.tags,
      sourceNote: form.sourceNote || null,
      editorNote: form.editorNote || null,
      status,
    };
    const r = await save.mutateAsync(payload).catch(() => null);
    if (!r) return;
    const next = { ...form, status };
    setForm(next);
    setSavedJson(JSON.stringify(next));
    void utils.admin.invalidate();
    setMessage(
      `${r.code ?? "Soru"} kaydedildi${status === "published" ? " ve yayında" : ""}.` +
        (r.regraded ? ` Cevap anahtarı değiştiği için ${r.regraded} öğrenci cevabı yeniden puanlandı.` : ""),
    );
    if (andNew) {
      const q = new URLSearchParams({ konu: form.topicId, tip: form.type, n: String(Date.now()) });
      if (form.passageMode === "shared" && form.passage) q.set("metin", form.passage.id);
      router.push(`/yonetim/sorular/yeni?${q.toString()}`);
    } else if (!id) {
      router.replace(`/yonetim/sorular/${r.id}`);
    }
  }

  // Ctrl+S
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (save.isPending) return;
        if (form.status === "published" && errors.length) {
          setMessage(null);
          alert(`Yayındaki soru kaydedilemedi, eksikler var:\n• ${errors.join("\n• ")}\n\nTaslak olarak kaydetmek için durumu "Taslak" yap.`);
          return;
        }
        if (form.topicId) void submit(form.status);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // ---------------- Tip seçimi / şablon ----------------
  function chooseType(t: QuestionType) {
    const def = typeDef(t);
    const stemIsTemplate = !form.stem.trim() || QUESTION_TYPES.some((x) => x.stem === form.stem);
    const optionsEmpty = form.options.every((o) => !o.trim()) || QUESTION_TYPES.some((x) => x.options?.join() === form.options.join());
    let stem = form.stem;
    let options = form.options;
    if (def.stem && (stemIsTemplate || confirm("Soru kökü bu tipin şablonuyla değiştirilsin mi?"))) stem = def.stem;
    if (def.options && (optionsEmpty || confirm("Şıklar bu tipin şablonuyla (ör. Yalnız I, I ve II...) değiştirilsin mi?")))
      options = [...def.options];
    update({ type: t, stem, options });
  }

  function applyTemplate(t: TopicTemplate) {
    const hasContent = form.stem.trim() || form.options.some((o) => o.trim()) || form.solution.trim();
    if (hasContent && !confirm("Kök, şıklar ve çözüm şablonla değiştirilsin mi?")) return;
    update({
      stem: t.stem,
      options: t.options ? [...t.options] : ["", "", "", "", ""],
      correctIndex: t.correctIndex ?? 0,
      solution: t.solution ?? "",
      distractors: ["", "", "", "", ""],
      type: t.stem.includes("```grafik") ? "graph" : form.type,
    });
  }

  const numericOptions = form.options.map(parseNumber);
  const canSortNumeric = numericOptions.every((n) => n !== null);
  function sortNumeric() {
    const idx = [0, 1, 2, 3, 4].sort((a, b) => numericOptions[a]! - numericOptions[b]!);
    setForm((f) => ({
      ...f,
      options: idx.map((i) => f.options[i]!),
      distractors: idx.map((i) => f.distractors[i]!),
      correctIndex: idx.indexOf(f.correctIndex),
    }));
  }

  const canPublish = errors.length === 0;

  return (
    <RichEditorProvider>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_460px]">
        {/* ====================== Sol: form ====================== */}
        <div className="min-w-0 space-y-5 pb-28">
          <div className="sticky top-14 z-20 -mx-1 bg-paper px-1 pt-2 pb-2">
            <Toolbar paletteGroup={defaultGroup(subject?.slug, topic?.slug)} />
          </div>

          <Section n={1} title="Ders, konu ve zorluk">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="subj">Ders</label>
                <select
                  id="subj"
                  className="input"
                  value={form.subjectId}
                  onChange={(e) => update({ subjectId: e.target.value, topicId: "", outcome: "" })}
                >
                  <option value="">Ders seç</option>
                  {tree.data?.map((s) => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label" htmlFor="topic">Konu</label>
                <select
                  id="topic"
                  className="input"
                  value={form.topicId}
                  disabled={!subject}
                  onChange={(e) => update({ topicId: e.target.value, outcome: "" })}
                >
                  <option value="">Konu seç</option>
                  {subject?.topics.map((t) => (
                    <option key={t.id} value={t.id}>{t.order + 1}. {t.name}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="label" htmlFor="outcome">Kazanım</label>
                <input
                  id="outcome"
                  className="input"
                  list="outcomes"
                  placeholder={topic?.outcomes.length ? "Listeden seç ya da yaz" : "Bu sorunun ölçtüğü beceri (ör. Ardışık yüzde değişimleri)"}
                  value={form.outcome}
                  onChange={(e) => update({ outcome: e.target.value })}
                />
                <datalist id="outcomes">
                  {topic?.outcomes.map((o) => <option key={o} value={o} />)}
                </datalist>
              </div>
              <div className="sm:col-span-2">
                <span className="label">Zorluk</span>
                <div className="flex gap-2">
                  {[
                    [1, "Kolay"],
                    [2, "Orta"],
                    [3, "Zor"],
                  ].map(([v, l]) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => update({ difficulty: v as number })}
                      className={cn(
                        "h-10 flex-1 rounded-xl border-2 text-sm font-bold transition",
                        form.difficulty === v ? "border-brand bg-brand-soft text-brand-dark" : "border-line text-ink-2 hover:border-line-2",
                      )}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Section>

          <Section n={2} title="Soru tipi">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {QUESTION_TYPES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => chooseType(t.id)}
                  className={cn(
                    "rounded-xl border-2 px-3 py-2.5 text-left text-sm font-bold transition",
                    form.type === t.id ? "border-brand bg-brand-soft text-brand-dark" : "border-line text-ink-2 hover:border-line-2",
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <p className="mt-3 text-sm text-ink-2">{typeDef(form.type).hint}</p>
            {topic && TOPIC_TEMPLATES[topic.slug] && (
              <div className="mt-4 border-t border-line pt-4">
                <div className="mb-2 text-sm font-bold">{topic.name} için hızlı şablonlar</div>
                <div className="flex flex-wrap gap-1.5">
                  {TOPIC_TEMPLATES[topic.slug]!.map((t) => (
                    <button
                      key={t.label}
                      type="button"
                      onClick={() => applyTemplate(t)}
                      className="chip py-1 hover:border-brand hover:text-brand-dark"
                      title="Kökü, şıkları ve çözümü örnekle doldurur; sonra kendine göre değiştir"
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </Section>

          <Section n={3} title="Metin / paragraf">
            <div className="mb-4 inline-flex rounded-xl border border-line bg-paper p-1">
              {(
                [
                  ["none", "Metin yok / köke yazacağım"],
                  ["shared", "Ortak metin kullan"],
                ] as const
              ).map(([k, l]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => update({ passageMode: k, ...(k === "none" ? { passage: null } : {}) })}
                  className={cn(
                    "h-8 rounded-lg px-3 text-sm font-bold transition",
                    form.passageMode === k ? "bg-ink text-paper" : "text-ink-2 hover:text-ink",
                  )}
                >
                  {l}
                </button>
              ))}
            </div>
            {form.passageMode === "none" ? (
              <p className="text-sm text-ink-2">
                Bu soruya özel bir metin varsa doğrudan <b>soru kökünün üstüne</b> yaz, bir boş satır bırak ve soruyu yaz.
                Birden fazla soru aynı metni kullanacaksa (ör. &quot;1-3. soruları aşağıdaki parçaya göre cevaplayınız&quot;)
                <b> ortak metin</b> seç.
              </p>
            ) : (
              <PassagePicker
                subjectId={form.subjectId}
                value={form.passage}
                onChange={(p) => update({ passage: p })}
              />
            )}
          </Section>

          <Section n={4} title="Soru kökü">
            <RichTextarea
              id="stem"
              label="Soru kökü"
              value={form.stem}
              onChange={(v) => update({ stem: v })}
              rows={7}
              placeholder="Soruyu yaz. Formüller için $...$, altı çizili için ++sözcük++, boşluk için [[ ]]."
            />
            {negatives.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-3 rounded-xl border border-warn/30 bg-warn-soft px-4 py-2.5 text-sm">
                <AlertTriangle className="size-4 shrink-0 text-warn" />
                <span className="flex-1">
                  Olumsuz soru kökü: <b>{negatives.join(", ")}</b>. ÖSYM bu ifadeleri kalın ve altı çizili yazar.
                </span>
                <button type="button" onClick={() => update({ stem: formatNegatives(form.stem) })} className="btn btn-secondary btn-sm">
                  <Wand2 className="size-3.5" />
                  Düzelt
                </button>
              </div>
            )}
            {dup.data && dup.data.length > 0 && (
              <div className="mt-3 rounded-xl border border-bad/30 bg-bad-soft px-4 py-3 text-sm">
                <div className="flex items-center gap-2 font-bold text-bad-dark">
                  <CircleAlert className="size-4" />
                  {dup.data.some((d) => d.exact) ? "Bu soru zaten var" : "Benzer sorular var"}
                </div>
                <ul className="mt-1.5 space-y-1">
                  {dup.data.map((d) => (
                    <li key={d.id}>
                      <Link href={`/yonetim/sorular/${d.id}`} target="_blank" className="font-mono font-bold hover:underline">
                        {d.code ?? "kodsuz"}
                      </Link>{" "}
                      <span className="text-ink-2">{d.stem}…</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Section>

          <Section
            n={5}
            title="Şıklar ve hata notları"
            aside={
              canSortNumeric && (
                <button type="button" onClick={sortNumeric} className="btn btn-ghost btn-sm" title="Sayısal şıkları küçükten büyüğe diz (doğru cevap korunur)">
                  <ArrowDownWideNarrow className="size-4" />
                  Küçükten büyüğe
                </button>
              )
            }
          >
            <p className="mb-4 text-sm text-ink-2">
              Doğru cevabı harfe tıklayarak işaretle. Her yanlış şık için, o şıkkı seçen öğrenciye gösterilecek kısa
              açıklamayı yaz: <i>hangi hatayı yaptı?</i>
            </p>
            <div className="space-y-3">
              {form.options.map((opt, i) => {
                const correct = form.correctIndex === i;
                return (
                  <div
                    key={i}
                    className={cn(
                      "rounded-2xl border-2 p-3 transition",
                      correct ? "border-ok bg-ok-soft/60" : "border-line",
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <button
                        type="button"
                        onClick={() => update({ correctIndex: i })}
                        className={cn(
                          "mt-1 flex size-9 shrink-0 items-center justify-center rounded-xl text-[15px] font-extrabold transition",
                          correct ? "bg-ok text-white" : "bg-paper-2 text-ink-2 hover:bg-line",
                        )}
                        title={correct ? "Doğru cevap" : "Doğru cevap olarak işaretle"}
                      >
                        {correct ? <Check className="size-4" strokeWidth={3} /> : LETTERS[i]}
                      </button>
                      <div className="min-w-0 flex-1 space-y-2">
                        <RichTextarea
                          label={`${LETTERS[i]} şıkkı`}
                          value={opt}
                          onChange={(v) => setOption(i, v)}
                          singleLine
                          placeholder={`${LETTERS[i]} şıkkı`}
                          className="[&>label]:sr-only"
                        />
                        {correct ? (
                          <p className="pl-1 text-xs font-bold text-ok-dark">Doğru cevap</p>
                        ) : (
                          <RichTextarea
                            label={`${LETTERS[i]} hata notu`}
                            value={form.distractors[i] ?? ""}
                            onChange={(v) => setNote(i, v)}
                            singleLine
                            placeholder="Bu şıkkı seçen öğrenciye: ör. “Yaş farkını cevap sandın; soru geçen süreyi soruyordu.”"
                            className="[&>label]:sr-only"
                            inputClassName="bg-paper text-[14px] py-2"
                          />
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Section>

          <Section n={6} title="Çözüm">
            <RichTextarea
              id="solution"
              label="Adım adım çözüm"
              value={form.solution}
              onChange={(v) => update({ solution: v })}
              rows={6}
              placeholder="Öğrencinin takip edebileceği şekilde adım adım çöz."
            />
            <RichTextarea
              id="alt"
              label={<>Pratik yol <span className="font-normal text-ink-3">(isteğe bağlı)</span></>}
              value={form.altSolution}
              onChange={(v) => update({ altSolution: v })}
              rows={3}
              placeholder="Sınavda zaman kazandıran kısa yol, eleme yöntemi…"
              className="mt-4"
            />
          </Section>

          <Section n={7} title="Etiketler ve notlar">
            <span className="label">Etiketler</span>
            <div className="flex flex-wrap gap-1.5">
              {TAGS.map((t) => {
                const on = form.tags.includes(t.id);
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => update({ tags: on ? form.tags.filter((x) => x !== t.id) : [...form.tags, t.id] })}
                    className={cn("chip py-1", on && "border-brand bg-brand-soft text-brand-dark")}
                  >
                    {on && <Check className="size-3" strokeWidth={3} />}
                    {t.label}
                  </button>
                );
              })}
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="src">Kaynak notu</label>
                <input
                  id="src"
                  className="input"
                  placeholder="ör. 2024 TYT benzeri, özgün"
                  value={form.sourceNote}
                  onChange={(e) => update({ sourceNote: e.target.value })}
                />
              </div>
              <div>
                <label className="label" htmlFor="enote">Editör notu <span className="font-normal text-ink-3">(öğrenci görmez)</span></label>
                <input
                  id="enote"
                  className="input"
                  placeholder="ör. Şekil yeniden çizilecek"
                  value={form.editorNote}
                  onChange={(e) => update({ editorNote: e.target.value })}
                />
              </div>
            </div>
          </Section>
        </div>

        {/* ====================== Sağ: kontroller + önizleme ====================== */}
        <aside className="space-y-4 xl:sticky xl:top-20 xl:max-h-[calc(100vh-6rem)] xl:self-start xl:overflow-y-auto xl:pb-24">
          <div className="card p-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-extrabold">Kontrol</span>
              {errors.length === 0 ? (
                <span className="chip border-ok/30 bg-ok-soft text-ok-dark">Yayına hazır</span>
              ) : (
                <span className="chip border-bad/30 bg-bad-soft text-bad-dark">{errors.length} eksik</span>
              )}
            </div>
            {errors.length === 0 && warnings.length === 0 ? (
              <p className="text-sm text-ink-3">Her şey yerinde.</p>
            ) : (
              <ul className="space-y-1.5 text-sm">
                {errors.map((e) => (
                  <li key={e} className="flex gap-2 text-bad-dark">
                    <CircleAlert className="mt-0.5 size-3.5 shrink-0" />
                    {e}
                  </li>
                ))}
                {warnings.map((w) => (
                  <li key={w} className="flex gap-2 text-ink-2">
                    <AlertTriangle className="mt-0.5 size-3.5 shrink-0 text-warn" />
                    {w}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <div className="eyebrow mb-2">Öğrenci önizlemesi</div>
            <QuestionPreview
              passage={form.passageMode === "shared" ? (form.passage?.body ?? null) : null}
              stem={form.stem}
              options={form.options}
              correctIndex={form.correctIndex}
              distractors={form.distractors}
              solution={form.solution}
              altSolution={form.altSolution}
              topicName={topic?.name}
              subjectName={subject?.name}
              difficulty={form.difficulty}
              code={code}
              onFormulaErrors={setFormulaErrors}
            />
          </div>
        </aside>
      </div>

      {/* ====================== Alt bar ====================== */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1500px] flex-wrap items-center gap-3 px-4 py-3 sm:px-6">
          <div className="inline-flex rounded-xl border border-line bg-paper p-1">
            {(["draft", "published", "retired"] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => update({ status: s })}
                disabled={s === "published" && !canPublish}
                title={s === "published" && !canPublish ? "Önce eksikleri tamamla" : undefined}
                className={cn(
                  "h-8 rounded-lg px-3 text-sm font-bold transition disabled:opacity-40",
                  form.status === s
                    ? s === "published"
                      ? "bg-ok text-white"
                      : s === "retired"
                        ? "bg-bad text-white"
                        : "bg-ink text-paper"
                    : "text-ink-2 hover:text-ink",
                )}
              >
                {STATUS_LABEL[s]}
              </button>
            ))}
          </div>
          <div className="min-w-0 flex-1 text-sm">
            {save.error ? (
              <span className="font-semibold text-bad">{save.error.message}</span>
            ) : message ? (
              <span className="font-semibold text-ok-dark">{message}</span>
            ) : dirty ? (
              <span className="text-warn">Kaydedilmemiş değişiklikler var · Ctrl+S</span>
            ) : (
              <span className="text-ink-3">Kaydedildi</span>
            )}
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={save.isPending || !form.topicId || (form.status === "published" && !canPublish)}
            onClick={() => void submit(form.status, true)}
          >
            Kaydet ve yeni soru
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            disabled={save.isPending || !form.topicId || (form.status === "published" && !canPublish)}
            onClick={() => void submit(form.status)}
          >
            {save.isPending && <Spinner />}
            {form.status === "published" ? "Kaydet ve yayınla" : "Kaydet"}
          </button>
        </div>
      </div>
    </RichEditorProvider>
  );
}

// ---------------------------------------------------------------------------
// Ortak metin seçici
// ---------------------------------------------------------------------------

function PassagePicker({
  subjectId,
  value,
  onChange,
}: {
  subjectId: string;
  value: { id: string; title: string; body: string } | null;
  onChange: (p: { id: string; title: string; body: string } | null) => void;
}) {
  const [search, setSearch] = useState("");
  const [creating, setCreating] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const list = api.admin.passages.useQuery(
    { search: search || undefined, subjectId: subjectId || undefined },
    { enabled: !value },
  );
  const utils = api.useUtils();
  const savePassage = api.admin.savePassage.useMutation({
    onSuccess: ({ id }) => {
      onChange({ id, title, body });
      setCreating(false);
      void utils.admin.passages.invalidate();
    },
  });

  if (value) {
    return (
      <div className="rounded-xl border border-line bg-paper p-4">
        <div className="mb-2 flex items-center gap-2">
          <span className="font-bold">{value.title}</span>
          <span className="flex-1" />
          <Link href={`/yonetim/metinler/${value.id}`} target="_blank" className="btn btn-ghost btn-sm">
            <ExternalLink className="size-3.5" />
            Metni düzenle
          </Link>
          <button type="button" onClick={() => onChange(null)} className="btn btn-ghost btn-sm">
            Değiştir
          </button>
        </div>
        <div className="max-h-56 overflow-y-auto rounded-lg bg-surface px-4 py-3">
          <Markdown className="text-[15px]">{value.body}</Markdown>
        </div>
        <p className="mt-2 text-xs text-ink-3">
          Bu metin öğrenciye soru kökünün üstünde gösterilir. Kökte sadece soruyu yaz.
        </p>
      </div>
    );
  }

  if (creating) {
    return (
      <div className="space-y-3 rounded-xl border border-line bg-paper p-4">
        <div>
          <label className="label" htmlFor="ptitle">Kısa başlık <span className="font-normal text-ink-3">(sadece panelde görünür)</span></label>
          <input id="ptitle" className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="ör. Okuma alışkanlığı paragrafı" />
        </div>
        <RichTextarea id="pbody" label="Metin" value={body} onChange={setBody} rows={8} placeholder="Paragrafı / şiiri / metni yaz. Numaralı cümleler için {I}, {II}..." />
        {savePassage.error && <ErrorBox message={savePassage.error.message} />}
        <div className="flex justify-end gap-2">
          <button type="button" onClick={() => setCreating(false)} className="btn btn-ghost btn-sm">Vazgeç</button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            disabled={savePassage.isPending || title.trim().length < 2 || body.trim().length < 10}
            onClick={() => savePassage.mutate({ title, body, subjectId: subjectId || null })}
          >
            Metni kaydet ve kullan
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-line bg-paper p-4">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-3" />
          <input className="input pl-9" placeholder="Ortak metinlerde ara" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <button type="button" onClick={() => setCreating(true)} className="btn btn-secondary">Yeni metin</button>
      </div>
      <div className="mt-3 max-h-72 space-y-1.5 overflow-y-auto">
        {list.data?.length === 0 && <p className="py-4 text-center text-sm text-ink-3">Metin bulunamadı.</p>}
        {list.data?.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={async () => {
              const full = await utils.admin.passage.fetch({ id: p.id });
              onChange({ id: full.id, title: full.title, body: full.body });
            }}
            className="block w-full rounded-lg border border-line bg-surface px-3 py-2 text-left hover:border-line-2"
          >
            <div className="flex justify-between gap-2 text-sm font-bold">
              {p.title}
              <span className="font-normal text-ink-3">{p.questionCount} soru</span>
            </div>
            <div className="truncate text-xs text-ink-3">
              <InlineMarkdown>{p.excerpt}</InlineMarkdown>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
