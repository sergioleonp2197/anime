import "dotenv/config";

import Fastify from "fastify";

import { env } from "./config/env.js";
import { registerCorePlugins } from "./plugins/registerCorePlugins.js";
import { animeRoutes } from "./routes/animeRoutes.js";
import { newsletterRoutes } from "./routes/newsletterRoutes.js";

export function buildServer() {
  const app = Fastify({
    logger: true
  });

  app.get("/api/health", async () => ({
    status: "ok",
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  }));

  app.setErrorHandler((error, _, reply) => {
    const knownError = error as { statusCode?: number; message?: string };
    const statusCode = typeof knownError.statusCode === "number" ? knownError.statusCode : 500;
    const message = statusCode >= 500 ? "Unexpected server error" : knownError.message || "Request error";

    app.log.error(error);
    reply.status(statusCode).send({ message });
  });

  app.register(async (instance) => {
    await registerCorePlugins(instance);
    await instance.register(animeRoutes, { prefix: "/anime" });
    await instance.register(newsletterRoutes, { prefix: "/newsletter" });
  }, { prefix: "/api" });

  return app;
}

async function start(): Promise<void> {
  const app = buildServer();

  try {
    await app.listen({
      host: env.HOST,
      port: env.PORT
    });
    app.log.info(`API listening at http://${env.HOST}:${env.PORT}`);
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
}

start();
