import { initTRPC } from "@trpc/server";
import { db } from "../db";

export const createTRPCContext = () => {
  return { db }; // 👈 ini yang nanti dibaca ctx
};

const t = initTRPC.context<typeof createTRPCContext>().create(); // 👈 tambahkan typing context

export const createTRPCRouter = t.router;
export const publicProcedure = t.procedure;