import { FastifyPluginAsyncTypebox } from "@fastify/type-provider-typebox";
import { successResponseSchema } from "../../shared/http-response";
import { getDashboard } from "./dashboard.controller";
import { DashboardResponseSchema } from "./dashboard.schema";

const dashboardRoutes: FastifyPluginAsyncTypebox = async (fastify) => {
  fastify.get(
    "/dashboard",
    {
      preHandler: fastify.authenticate,
      schema: {
        tags: ["Dashboard"],
        summary: "Indicadores generales",
        response: {
          200: successResponseSchema(DashboardResponseSchema),
        },
      },
    },
    getDashboard,
  );
};

export default dashboardRoutes;
