import type { FastifyInstance } from "fastify";
import { z } from "zod";

import { getNewsletterMetrics, subscribeToNewsletter } from "../services/newsletterService.js";

const subscribeSchema = z.object({
  email: z.email(),
  source: z.string().min(2).max(60).default("landing-page"),
  acceptedTerms: z.boolean().refine((value) => value === true, {
    message: "You must accept terms"
  })
});

export async function newsletterRoutes(app: FastifyInstance): Promise<void> {
  app.post("/subscribe", async (request, reply) => {
    const parsed = subscribeSchema.safeParse(request.body);

    if (!parsed.success) {
      return reply.status(400).send({
        message: "Validation error",
        errors: parsed.error.flatten()
      });
    }

    const result = await subscribeToNewsletter(
      parsed.data.email,
      parsed.data.source,
      parsed.data.acceptedTerms
    );

    reply.header("cache-control", "no-store");
    return reply.status(result.created ? 201 : 200).send({
      created: result.created,
      message: result.created
        ? "You are now on the early access list"
        : "Email already subscribed"
    });
  });

  app.get("/metrics", async (_, reply) => {
    const metrics = await getNewsletterMetrics();
    reply.header("cache-control", "no-store");
    return reply.send({ data: metrics });
  });
}
