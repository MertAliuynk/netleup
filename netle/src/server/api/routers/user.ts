import { z } from "zod";

import { createTRPCRouter, protectedProcedure } from "~/server/api/trpc";

export const userRouter = createTRPCRouter({
  me: protectedProcedure.query(async ({ ctx }) => {
    const u = await ctx.db.user.findUniqueOrThrow({
      where: { id: ctx.session.user.id },
    });
    return {
      id: u.id,
      name: u.name,
      email: u.email,
      field: u.field,
      examYear: u.examYear,
      dailyGoal: u.dailyGoal,
      targetNet: u.targetNet,
      role: u.role,
      createdAt: u.createdAt,
    };
  }),

  update: protectedProcedure
    .input(
      z.object({
        name: z.string().trim().min(2).max(60).optional(),
        field: z.enum(["SAY", "EA", "SOZ", "DIL"]).optional(),
        examYear: z.number().int().min(2025).max(2035).optional(),
        dailyGoal: z.number().int().min(5).max(500).optional(),
        targetNet: z.number().int().min(0).max(160).nullable().optional(),
        role: z.enum(["student", "teacher"]).optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      await ctx.db.user.update({
        where: { id: ctx.session.user.id },
        data: input,
      });
      return { ok: true };
    }),
});
