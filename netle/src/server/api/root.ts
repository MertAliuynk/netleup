import { adminRouter } from "~/server/api/routers/admin";
import { classroomRouter } from "~/server/api/routers/classroom";
import { contentRouter } from "~/server/api/routers/content";
import { examRouter } from "~/server/api/routers/exam";
import { notebookRouter } from "~/server/api/routers/notebook";
import { questionRouter } from "~/server/api/routers/question";
import { statsRouter } from "~/server/api/routers/stats";
import { testRouter } from "~/server/api/routers/test";
import { userRouter } from "~/server/api/routers/user";
import { createCallerFactory, createTRPCRouter } from "~/server/api/trpc";

export const appRouter = createTRPCRouter({
  content: contentRouter,
  test: testRouter,
  exam: examRouter,
  notebook: notebookRouter,
  classroom: classroomRouter,
  stats: statsRouter,
  user: userRouter,
  question: questionRouter,
  admin: adminRouter,
});

export type AppRouter = typeof appRouter;

export const createCaller = createCallerFactory(appRouter);
