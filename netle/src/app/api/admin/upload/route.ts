import { createHash } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import { auth } from "~/server/better-auth";
import { db } from "~/server/db";
import { MAX_UPLOAD_BYTES, UPLOAD_DIR, UPLOAD_TYPES } from "~/server/uploads";

export async function POST(req: Request) {
  const session = await auth.api.getSession({ headers: req.headers });
  if (!session) return Response.json({ error: "Giriş yapmalısın." }, { status: 401 });
  const user = await db.user.findUnique({ where: { id: session.user.id }, select: { role: true } });
  if (user?.role !== "admin") return Response.json({ error: "Yetkin yok." }, { status: 403 });

  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return Response.json({ error: "Dosya bulunamadı." }, { status: 400 });

  const ext = UPLOAD_TYPES[file.type];
  if (!ext) {
    return Response.json({ error: "Sadece PNG, JPG, WEBP veya GIF yükleyebilirsin." }, { status: 400 });
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return Response.json({ error: "Dosya 3 MB'tan büyük olamaz." }, { status: 400 });
  }

  const buf = Buffer.from(await file.arrayBuffer());
  // Aynı dosya iki kez yüklenirse aynı adı alır
  const name = `${createHash("sha256").update(buf).digest("hex").slice(0, 24)}.${ext}`;
  await mkdir(UPLOAD_DIR, { recursive: true });
  await writeFile(path.join(UPLOAD_DIR, name), buf);

  return Response.json({ url: `/api/uploads/${name}` });
}
