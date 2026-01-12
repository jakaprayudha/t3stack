import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "../trpc";


export const todoRouter = createTRPCRouter({
  all: publicProcedure.query(({ ctx }) => {
    return ctx.db.todo.findMany({
      orderBy: { id: "desc" },
    });
  }),

  add: publicProcedure
    .input(z.object({ title: z.string().min(1) }))
    .mutation(({ ctx, input }) => {
      return ctx.db.todo.create({ data: { title: input.title } });
    }),

  delete: publicProcedure
    .input(z.object({ id: z.number() }))
    .mutation(({ ctx, input }) => {
      return ctx.db.todo.delete({ where: { id: input.id } });
    }),
});