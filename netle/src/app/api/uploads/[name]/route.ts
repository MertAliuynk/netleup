import { readFile } from "node:fs/promises";
import path from "node:path";

import { UPLOAD_DIR, UPLOAD_NAME } from "~/server/uploads";

const MIME: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  webp: "image/webp",
  gif: "image/gif",
};

export async function GET(_req: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  // Sadece bizim ürettiğimiz dosya adları (klasör dışına çıkmayı engeller)
  if (!UPLOAD_NAME.test(name)) return new Response("Bulunamadı", { status: 404 });
  try {
    const data = await readFile(path.join(UPLOAD_DIR, name));
    return new Response(new Uint8Array(data), {
      headers: {
        "Content-Type": MIME[name.split(".").pop()!]!,
        // İçerik adresi dosyanın özetinden geldiği için değişmez
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("Bulunamadı", { status: 404 });
  }
}
