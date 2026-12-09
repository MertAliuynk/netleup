import type { Metadata } from "next";

import { LEGAL } from "~/lib/legal";

export const metadata: Metadata = {
  title: "Gizlilik politikası ve KVKK aydınlatma metni",
  description: "NetleUp'ın hangi kişisel verileri hangi amaçla işlediği ve KVKK kapsamındaki hakların.",
  alternates: { canonical: "/gizlilik" },
};

export default function PrivacyPage() {
  return (
    <>
      <h1 className="text-[32px] leading-tight font-extrabold tracking-tight">Gizlilik politikası ve KVKK aydınlatma metni</h1>
      <p className="text-sm text-ink-3">Son güncelleme: {LEGAL.updated}</p>

      <p>
        Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında, {LEGAL.service} hizmetini kullanırken
        kişisel verilerinin nasıl işlendiğini açıklar. Veri sorumlusu <b>{LEGAL.controller}</b>&apos;dır.
      </p>

      <h2>Hangi verileri topluyoruz?</h2>
      <ul>
        <li><b>Hesap bilgileri:</b> adın, e-posta adresin, şifren (şifre geri döndürülemez biçimde, özetlenerek saklanır).</li>
        <li><b>Profil tercihleri:</b> alanın (SAY, EA, SÖZ, DİL), sınav yılın, günlük soru hedefin, hedef netin.</li>
        <li><b>Çalışma verileri:</b> çözdüğün sorular, verdiğin cevaplar, sürelerin, deneme sonuçların, yanlış defterine eklediğin notlar.</li>
        <li><b>Sınıf verileri:</b> katıldığın sınıflar ve ödev sonuçların (öğretmenin bu sınıftaki verilerini görebilir).</li>
        <li><b>Teknik veriler:</b> oturum bilgisi, IP adresi ve tarayıcı bilgisi (güvenlik ve oturum yönetimi için).</li>
      </ul>

      <h2>Bu verileri neden işliyoruz?</h2>
      <ul>
        <li>Hesabını oluşturmak ve oturumunu açık tutmak,</li>
        <li>Sana daha önce çözmediğin soruları göstermek, eksik konularını tespit etmek, istatistiklerini hazırlamak,</li>
        <li>Öğretmeninin katıldığın sınıftaki ödevleri takip edebilmesini sağlamak,</li>
        <li>Hatalı soru bildirimlerini incelemek ve hizmetin güvenliğini sağlamak.</li>
      </ul>
      <p>
        Bu işleme, KVKK madde 5/2-(c) uyarınca sözleşmenin kurulması ve ifası ile 5/2-(f) uyarınca meşru menfaat hukuki
        sebeplerine dayanır. Verilerini reklam amacıyla kullanmıyor ve satmıyoruz.
      </p>

      <h2>Verileri kimlerle paylaşıyoruz?</h2>
      <p>
        Verilerin; barındırma (sunucu) hizmeti aldığımız şirketlerle, hizmetin çalışması için gerekli olduğu ölçüde paylaşılır.
        Katıldığın bir sınıfın öğretmeni; o sınıftaki ödev sonuçlarını, çözdüğün soru sayısını, başarı oranını ve eksik
        konularını görebilir. Yasal bir zorunluluk olmadıkça başka kimseyle paylaşılmaz.
      </p>

      <h2>18 yaşından küçük kullanıcılar</h2>
      <p>
        Kullanıcılarımızın çoğu lise öğrencisidir. 18 yaşından küçüksen, kayıt olmadan önce bu metni velinle birlikte okumanı
        öneririz. Velin, aşağıdaki iletişim adresinden çocuğuna ait verilerle ilgili her türlü talepte bulunabilir.
      </p>

      <h2>Ne kadar süre saklıyoruz?</h2>
      <p>
        Verilerin hesabın açık olduğu sürece saklanır. Hesabını sildiğinde çalışma verilerin, yanlış defterin ve sınıf
        üyeliklerin kalıcı olarak silinir. Gönderdiğin hatalı soru bildirimleri de hesabınla birlikte silinir.
      </p>

      <h2>Hakların</h2>
      <p>KVKK madde 11 uyarınca; verilerinin işlenip işlenmediğini öğrenme, bilgi talep etme, düzeltilmesini ya da silinmesini isteme, işlemeye itiraz etme haklarına sahipsin.</p>
      <ul>
        <li>Profil bilgilerini <b>Ayarlar</b> sayfasından düzeltebilirsin.</li>
        <li>Hesabını ve bütün verilerini <b>Ayarlar → Hesabı sil</b> bölümünden kendin silebilirsin.</li>
        <li>Diğer talepler için: <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a></li>
      </ul>

      <h2>Çerezler</h2>
      <p>
        Sadece oturumunu açık tutmak için zorunlu bir çerez ve tema tercihini (açık/koyu) hatırlamak için tarayıcı depolaması
        kullanıyoruz. Reklam ya da takip çerezi kullanmıyoruz.
      </p>
    </>
  );
}
