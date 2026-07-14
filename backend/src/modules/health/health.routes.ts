import { FastifyPluginAsyncTypebox } from "@fastify/type-provider-typebox";
import { HealthResponseSchema } from "./health.schema";

const healthRoutes: FastifyPluginAsyncTypebox = async (fastify) => {
  fastify.get(
    "/health",
    {
      schema: {
        tags: ["Health"],
        summary: "Verificar estado del servidor",
        response: {
          200: HealthResponseSchema,
        },
      },
    },
    async () => ({
      status: "ok",
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    })
  );
};

export default healthRoutes;
