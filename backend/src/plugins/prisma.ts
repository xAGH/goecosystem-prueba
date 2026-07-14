import { PrismaPg } from "@prisma/adapter-pg";
import type { FastifyInstance } from "fastify";
import fp from "fastify-plugin";
import { Env } from "../config/env";
import { PrismaClient } from "../generated/client";

export default fp(async (fastify: FastifyInstance) => {
  const prisma = new PrismaClient({
    adapter: new PrismaPg({
      connectionString: Env.DATABASE_URL,
    }),
  });

  await prisma.$connect();

  fastify.decorate("prisma", prisma);

  fastify.addHook("onClose", async () => {
    await prisma.$disconnect();
  });
});
