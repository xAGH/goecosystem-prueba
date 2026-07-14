import "fastify";
import type { FastifyReply, FastifyRequest } from "fastify";

import { PrismaClient, RolUsuario } from "../generated/client";

declare module "fastify" {
  interface FastifyInstance {
    prisma: PrismaClient;
    authenticate: (request: FastifyRequest, reply: FastifyReply) => Promise<void>;
  }
}

declare module "@fastify/jwt" {
  interface FastifyJWT {
    payload: { id: number; usuario: string; rol: RolUsuario };
    user: { id: number; usuario: string; rol: RolUsuario };
  }
}
