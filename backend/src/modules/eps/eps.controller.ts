import { FastifyReply, FastifyRequest } from "fastify";
import { sendSuccess } from "../../shared/http-response";

export const getEps = async (request: FastifyRequest, reply: FastifyReply) => {
  const eps = await request.server.prisma.eps.findMany({
    orderBy: { nombre: "asc" },
  });

  return sendSuccess(reply, 200, eps);
};
