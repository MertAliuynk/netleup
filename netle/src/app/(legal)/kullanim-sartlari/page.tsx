import type { Metadata } from "next";
import Link from "next/link";

import { LEGAL } from "~/lib/legal";

export const metadata: Metadata = {
  title: "Kullanım şartları",
  description: "NetleUp'ı kullanırken geçerli olan kurallar.",
  alternates: { canonical: "/kullanim-sartlari" },
};

export default function TermsPage() {
  return (
    <>
      <h1 className="text-[32px] leading-tight font-extrabold tracking-tight">Kullanım şartları</h1>
      <p className="text-sm text-ink-3">Son güncelleme: {LEGAL.updated}</p>

      <p>
        {LEGAL.service}&apos;a kayıt olarak bu şartları kabul etmiş olursun. Kişisel verilerinle ilgili ayrıntılar{" "}
        <Link href="/gizlilik">gizlilik politikasında</Link> yer alır.
      </p>

      <h2>Hizmet</h2>
      <p>
        {LEGAL.service}; YKS&apos;ye hazırlanan öğrenciler için konu anlatımları, soru çözme, deneme sınavları, yanlış defteri ve
        öğretmenler için sınıf takibi sunan bir çalışma platformudur. Sınav sonucuna dair bir garanti vermez; ÖSYM ile bir
        bağlantısı yoktur.
      </p>

      <h2>Hesabın</h2>
      <ul>
        <li>Kayıt olurken doğru bilgi vermeli ve şifreni kimseyle paylaşmamalısın.</li>
        <li>Hesabın üzerinden yapılan işlemlerden sen sorumlusun.</li>
        <li>Hesabını istediğin zaman Ayarlar sayfasından silebilirsin.</li>
      </ul>

      <h2>İçerik</h2>
      <ul>
        <li>
          Sorular editörlerimiz tarafından yazılır ya da yapay zekâ ile üretilip kontrol edilir. Bütün özene rağmen hata
          bulunabilir; böyle bir soruyla karşılaşırsan &quot;Soruda hata var&quot; butonuyla bildir.
        </li>
        <li>Sitedeki konu anlatımları, sorular ve çözümler {LEGAL.controller}&apos;a aittir; izinsiz kopyalanıp çoğaltılamaz.</li>
      </ul>

      <h2>Yasak kullanımlar</h2>
      <ul>
        <li>Soruları ya da içerikleri otomatik araçlarla toplu olarak indirmek,</li>
        <li>Sistemi aşırı yükleyecek ya da güvenliğini tehlikeye atacak girişimlerde bulunmak,</li>
        <li>Başka bir kullanıcının hesabını kullanmak.</li>
      </ul>
      <p>Bu kurallara uyulmaması durumunda hesap askıya alınabilir.</p>

      <h2>Değişiklikler ve iletişim</h2>
      <p>
        Bu şartlar güncellenebilir; önemli değişiklikleri site üzerinden duyururuz. Sorular için:{" "}
        <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>
      </p>
    </>
  );
}
