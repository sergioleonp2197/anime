import type { FastifyInstance } from "fastify";
import { z } from "zod";

import { getAnimeById, getTrendingAnime } from "../services/animeService.js";

const idParamsSchema = z.object({
  id: z.coerce.number().int().positive()
});

const trendingQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(24).default(12)
});

export async function animeRoutes(app: FastifyInstance): Promise<void> {
  app.get("/trending", async (request, reply) => {
    const parsed = trendingQuerySchema.safeParse(request.query);

    if (!parsed.success) {
      return reply.status(400).send({
        message: "Invalid query params",
        errors: parsed.error.flatten()
      });
    }

    const data = await getTrendingAnime(parsed.data.limit);
    reply.header("cache-control", "public, max-age=120, stale-while-revalidate=60");

    return reply.send({
      data,
      source: "catalog"
    });
  });

  app.get("/:id", async (request, reply) => {
    const parsed = idParamsSchema.safeParse(request.params);

    if (!parsed.success) {
      return reply.status(400).send({
        message: "Invalid anime id",
        errors: parsed.error.flatten()
      });
    }

    const anime = await getAnimeById(parsed.data.id);

    if (!anime) {
      return reply.status(404).send({ message: "Anime not found" });
    }

    reply.header("cache-control", "public, max-age=300, stale-while-revalidate=120");
    return reply.send({ data: anime });
  });
}
