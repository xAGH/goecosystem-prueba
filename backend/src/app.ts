import { TypeBoxTypeProvider } from "@fastify/type-provider-typebox";
import Fastify from "fastify";

import corsPlugin from "./plugins/cors";
import jwtPlugin from "./plugins/jwt";
import prismaPlugin from "./plugins/prisma";
import swaggerPlugin from "./plugins/swagger";

import authRoutes from "./modules/auth/auth.routes";
import dashboardRoutes from "./modules/dashboard/dashboard.routes";
import epsRoutes from "./modules/eps/eps.routes";
import healthRoutes from "./modules/health/health.routes";
import patientRoutes from "./modules/patient/patient.routes";

export function buildApp() {
  const fastify = Fastify({
    logger: {
      level: process.env.NODE_ENV === "production" ? "info" : "debug",
      transport:
        process.env.NODE_ENV !== "production"
          ? { target: "pino-pretty", options: { colorize: true } }
          : undefined,
    },
  }).withTypeProvider<TypeBoxTypeProvider>();

  fastify.register(corsPlugin);
  fastify.register(swaggerPlugin);
  fastify.register(prismaPlugin);
  fastify.register(jwtPlugin);

  // Rutas
  fastify.register(healthRoutes, { prefix: "/api" });
  fastify.register(authRoutes, { prefix: "/api" });
  fastify.register(patientRoutes, { prefix: "/api" });
  fastify.register(dashboardRoutes, { prefix: "/api" });
  fastify.register(epsRoutes, { prefix: "/api" });

  return fastify;
}
