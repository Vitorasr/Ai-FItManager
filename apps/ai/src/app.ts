import Fastify from "fastify";
import { AiLeadInputSchema, BotMessageContractSchema } from "@fitmanager/contracts";
import { ZodError } from "zod";
import { ProviderError } from "./lib/errors.js";
import { logger } from "./lib/logger.js";
import { createAiProvider } from "./providers/index.js";

export function buildApp() {
  const app = Fastify({ loggerInstance: logger });
  const provider = createAiProvider();

  app.get("/health", async () => ({ ok: true, service: "fitmanager-ai" }));

  app.post("/ai/leads/summarize", async (request, reply) => {
    const input = AiLeadInputSchema.parse(request.body);
    return reply.send(await provider.summarizeLead(input));
  });

  app.post("/ai/leads/qualify", async (request, reply) => {
    const input = AiLeadInputSchema.parse(request.body);
    return reply.send(await provider.qualifyLead(input));
  });

  app.post("/ai/leads/suggest-follow-up", async (request, reply) => {
    const input = AiLeadInputSchema.parse(request.body);
    return reply.send(await provider.suggestFollowUp(input));
  });

  app.post("/bot/message", async (request, reply) => {
    const input = BotMessageContractSchema.parse(request.body);
    return reply.send(await provider.answerBotMessage(input));
  });

  app.setErrorHandler((error, _request, reply) => {
    if (error instanceof ProviderError) {
      return reply.status(502).send({ ok: false, code: error.causeCode, message: error.message });
    }

    if (error instanceof ZodError) {
      return reply.status(400).send({ ok: false, code: "VALIDATION_ERROR", message: "Payload invalido", issues: error.issues });
    }

    app.log.error(error);
    return reply.status(500).send({ ok: false, code: "INTERNAL_ERROR", message: "Erro interno no AI Service" });
  });

  return app;
}
