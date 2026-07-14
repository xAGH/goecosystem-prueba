import { FastifyPluginAsyncTypebox } from "@fastify/type-provider-typebox";
import { ErrorResponseSchema } from "../../shared/http-response";
import { login } from "./auth.controller";
import { LoginBodySchema, LoginResponseSchema } from "./auth.schema";

const schema = {
  tags: ["Auth"],
  summary: "Iniciar sesión",
  body: LoginBodySchema,
  response: {
    200: LoginResponseSchema,
    401: ErrorResponseSchema,
  },
};

const authRoutes: FastifyPluginAsyncTypebox = async (fastify) => {
  fastify.post(
    "/auth/login",
    {
      schema,
    },
    login,
  );
};

export default authRoutes;
