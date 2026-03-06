import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import rateLimit from "@fastify/rate-limit";
import compress from "@fastify/compress";
import type { FastifyInstance } from "fastify";

import { env } from "../config/env.js";

export async function registerCorePlugins(app: FastifyInstance): Promise<void> {
  await app.register(helmet, {
    contentSecurityPolicy: false
  });

  await app.register(cors, {
    origin: env.FRONTEND_ORIGIN,
    credentials: false
  });

  await app.register(compress, {
    global: true,
    encodings: ["gzip", "deflate", "br"]
  });

  await app.register(rateLimit, {
    max: env.RATE_LIMIT_MAX,
    timeWindow: "1 minute",
    allowList: ["127.0.0.1"]
  });
}
