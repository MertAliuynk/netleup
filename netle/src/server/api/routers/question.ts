import { TRPCError } from "@trpc/server";
import { z } from "zod";

import { createTRPCRouter, protectedProcedure } from "~/server/api/trpc";

// Bu kadar farklı kullanıcının AÇIK bildirimi olursa soru havuzdan çıkarılır.
// Yöneticinin "hata yok" diye kapattığı bildirimler sayılmaz.
const DISABLE_AFTER_REPORTS = 3;

export const questionRouter = createTRPCRouter({
  report: protectedProcedure
    .input(
      z.object({
        questionId: z.string(),
        reason: z.enum(["wrong-answer", "no-answer", "typo", "unclear", "other"]),
        note: z.string().max(500).optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.session.user.id;

      // Sadece gerçekten karşılaştığı bir soruyu bildirebilir (rastgele kimliklerle soru kapatılamasın)
      const seen = await ctx.db.testQuestion.findFirst({
        where: { questionId: input.questionId, test: { userId } },
        select: { id: true },
      });
      if (!seen) throw new TRPCError({ code: "NOT_FOUND", message: "Soru bulunamadı." });

      await ctx.db.questionReport.upsert({
        where: { userId_questionId: { userId, questionId: input.questionId } },
        create: { userId, questionId: input.questionId, reason: input.reason, note: input.note },
        // Daha önce kapatılmış bildirimini yeniden gönderirse tekrar açılır
        update: { reason: input.reason, note: input.note, status: "open", resolution: null, resolvedAt: null },
      });

      const open = await ctx.db.questionReport.count({
        where: { questionId: input.questionId, status: "open" },
      });
      if (open >= DISABLE_AFTER_REPORTS) {
        await ctx.db.question.update({ where: { id: input.questionId }, data: { disabled: true } });
      }
      return { ok: true };
    }),
});
