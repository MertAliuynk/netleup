import { z } from "zod";

import { createTRPCRouter, protectedProcedure } from "~/server/api/trpc";

// Bu kadar farklı kullanıcı bildirirse soru havuzdan çıkarılır.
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
      await ctx.db.questionReport.upsert({
        where: {
          userId_questionId: {
            userId: ctx.session.user.id,
            questionId: input.questionId,
          },
        },
        create: {
          userId: ctx.session.user.id,
          questionId: input.questionId,
          reason: input.reason,
          note: input.note,
        },
        update: { reason: input.reason, note: input.note },
      });

      const count = await ctx.db.questionReport.count({
        where: { questionId: input.questionId },
      });
      if (count >= DISABLE_AFTER_REPORTS) {
        await ctx.db.question.update({
          where: { id: input.questionId },
          data: { disabled: true },
        });
      }
      return { ok: true };
    }),
});
