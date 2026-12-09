import type { Metadata } from "next";

import { RegisterForm } from "./register-form";

export const metadata: Metadata = {
  title: "Ücretsiz kayıt ol",
  description: "NetleUp hesabını 30 saniyede oluştur: TYT ve AYT konu anlatımları, sınırsız soru, deneme sınavları ve eksik konu takibi.",
  alternates: { canonical: "/kayit" },
};

export default function RegisterPage() {
  return <RegisterForm />;
}
