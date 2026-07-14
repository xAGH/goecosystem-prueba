import { defineConfig } from "prisma/config";
import { Env } from "./src/config/env";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    url: Env.DATABASE_URL,
  },
});
