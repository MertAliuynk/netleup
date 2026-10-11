import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";

import { env } from "~/env";
import { db } from "~/server/db";

export const auth = betterAuth({
  database: prismaAdapter(db, {
    provider: "sqlite",
  }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
  },
  session: {
    expiresIn: 60 * 60 * 24 * 30, // 30 gün
  },
  // Geliştirmede 3000 doluysa Next başka porta geçiyor (3001, 3002...); onları da kabul et.
  trustedOrigins:
    env.NODE_ENV === "development"
      ? Array.from({ length: 10 }, (_, i) => `http://localhost:${3000 + i}`)
      : [],
});

export type Session = typeof auth.$Infer.Session;
