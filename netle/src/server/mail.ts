import { env } from "~/env";

/**
 * E-posta gönderir. RESEND_API_KEY varsa Resend ile, yoksa (geliştirmede) içeriği terminale yazar.
 * Resend ücretsiz kotası küçük bir site için yeterli: resend.com → API Keys.
 */
export async function sendMail(to: string, subject: string, text: string) {
  if (!env.RESEND_API_KEY) {
    console.log(`\n[e-posta — RESEND_API_KEY yok, gönderilmedi]\nKime: ${to}\nKonu: ${subject}\n${text}\n`);
    return;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: env.MAIL_FROM, to, subject, text }),
  });
  if (!res.ok) {
    console.error("[e-posta] gönderilemedi:", res.status, await res.text());
    throw new Error("E-posta gönderilemedi.");
  }
}
