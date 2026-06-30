import cors from "@fastify/cors";
import sensible from "@fastify/sensible";
import Fastify from "fastify";
import { env } from "./config/env.js";
import { errorHandler } from "./lib/errors.js";
import { prisma } from "./lib/prisma.js";
import { leadRoutes } from "./modules/leads/lead.routes.js";

export async function buildApp() {
  const app = Fastify({
    logger: {
      level: env.NODE_ENV === "production" ? "info" : "debug"
    }
  });

  await app.register(cors, {
    origin: env.CORS_ORIGIN,
    credentials: true
  });
  await app.register(sensible);
  app.setErrorHandler(errorHandler);

  app.get("/health", async () => ({ ok: true }));
  await app.register(leadRoutes, { prefix: "/api" });

  app.addHook("onClose", async () => {
    await prisma.$disconnect();
  });

  return app;
}
