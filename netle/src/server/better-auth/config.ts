import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";

import { env } from "~/env";
import { db } from "~/server/db";
import { sendMail } from "~/server/mail";

export const auth = betterAuth({
  database: prismaAdapter(db, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    // Şifremi unuttum: bağlantı 1 saat geçerli, şifre değişince diğer oturumlar kapanır
    resetPasswordTokenExpiresIn: 60 * 60,
    revokeSessionsOnPasswordReset: true,
    sendResetPassword: async ({ user, url }) => {
      await sendMail(
        user.email,
        "NetleUp şifre sıfırlama",
        `Merhaba ${user.name},\n\nŞifreni sıfırlamak için aşağıdaki bağlantıya tıkla (1 saat geçerli):\n${url}\n\nBu isteği sen yapmadıysan bu e-postayı yok sayabilirsin; şifren değişmez.\n\nNetleUp`,
      );
    },
  },
  session: {
    expiresIn: 60 * 60 * 24 * 30, // 30 gün
  },
  // KVKK: kullanıcı hesabını ve bütün verisini silebilmeli (testler, defter, üyelikler ilişkilerle birlikte silinir)
  user: {
    deleteUser: { enabled: true },
  },
  // Kaba kuvvet girişlerine karşı istek sınırı (production'da varsayılan olarak da açık)
  rateLimit: {
    enabled: env.NODE_ENV === "production",
    window: 60,
    max: 100,
  },
  // Geliştirmede 3000 doluysa Next başka porta geçiyor (3001, 3002...); onları da kabul et.
  trustedOrigins:
    env.NODE_ENV === "development"
      ? Array.from({ length: 10 }, (_, i) => `http://localhost:${3000 + i}`)
      : [],
});

export type Session = typeof auth.$Infer.Session;
