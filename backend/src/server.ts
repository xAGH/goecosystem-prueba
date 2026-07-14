import "dotenv/config";
import { buildApp } from "./app";
import { Env } from "./config/env";

const app = buildApp();

app.listen({ port: Env.PORT, host: Env.HOST }, (err) => {
  if (err) {
    app.log.error(err);
    process.exit(1);
  }
});
