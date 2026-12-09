// Bir hesabı yönetici yapar (yönetim paneline erişim).
//   npm run admin:make -- ornek@mail.com
//   npm run admin:make -- ornek@mail.com --remove   (yetkiyi geri al)

import { db } from "~/server/db";

async function main() {
  const email = process.argv.find((a) => a.includes("@"));
  const remove = process.argv.includes("--remove");
  if (!email) {
    console.error("Kullanım: npm run admin:make -- ornek@mail.com");
    process.exit(1);
  }
  const user = await db.user.findUnique({ where: { email: email.toLowerCase() } });
  if (!user) {
    console.error(`${email} ile kayıtlı hesap yok. Önce sitede kayıt ol.`);
    process.exit(1);
  }
  await db.user.update({ where: { id: user.id }, data: { role: remove ? "student" : "admin" } });
  console.log(remove ? `${user.name} artık yönetici değil.` : `${user.name} artık yönetici. /yonetim adresinden panele girebilir.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => void db.$disconnect());
