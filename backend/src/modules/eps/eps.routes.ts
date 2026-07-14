import { FastifyPluginAsyncTypebox } from "@fastify/type-provider-typebox";
import { successResponseSchema } from "../../shared/http-response";
import { getEps } from "./eps.controller";
import { EpsListResponseSchema } from "./eps.schema";

const epsRoutes: FastifyPluginAsyncTypebox = async (fastify) => {
  fastify.get(
    "/eps",
    {
      preHandler: fastify.authenticate,
      schema: {
        tags: ["Eps"],
        summary: "Listar catálogo de EPS",
        response: {
          200: successResponseSchema(EpsListResponseSchema),
        },
      },
    },
    getEps,
  );
};

export default epsRoutes;
