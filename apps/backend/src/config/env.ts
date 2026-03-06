import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  HOST: z.string().default("0.0.0.0"),
  PORT: z.coerce.number().int().min(1).max(65535).default(8080),
  FRONTEND_ORIGIN: z.string().url().default("http://localhost:5173"),
  JIKAN_BASE_URL: z.string().url().default("https://api.jikan.moe/v4"),
  CACHE_TTL_SECONDS: z.coerce.number().int().positive().default(180),
  RATE_LIMIT_MAX: z.coerce.number().int().positive().default(120),
  NEWSLETTER_STORE_PATH: z.string().optional().default("")
});

export const env = envSchema.parse(process.env);
