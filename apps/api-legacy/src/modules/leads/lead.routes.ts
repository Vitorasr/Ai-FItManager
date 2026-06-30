import type { FastifyInstance } from "fastify";
import {
  createFollowUp,
  createLead,
  createPublicLead,
  createTrialClass,
  getLead,
  getMetrics,
  listLeads,
  updateLead,
  updateTrialClass
} from "./lead.service.js";

type IdParams = { id: string };
type TrialParams = { id: string; trialClassId: string };

export async function leadRoutes(app: FastifyInstance) {
  app.post("/public/leads", async (request, reply) => {
    const lead = await createPublicLead(request.body);
    return reply.status(201).send(lead);
  });

  app.get("/admin/metrics", async (request) => {
    const query = request.query as { academySlug?: string };
    return getMetrics(query.academySlug);
  });

  app.get("/admin/leads", async (request) => listLeads(request.query));

  app.post("/admin/leads", async (request, reply) => {
    const lead = await createLead(request.body);
    return reply.status(201).send(lead);
  });

  app.get<{ Params: IdParams }>("/admin/leads/:id", async (request) => getLead(request.params.id));

  app.patch<{ Params: IdParams }>("/admin/leads/:id", async (request) => {
    return updateLead(request.params.id, request.body);
  });

  app.post<{ Params: IdParams }>("/admin/leads/:id/trial-classes", async (request, reply) => {
    const trialClass = await createTrialClass(request.params.id, request.body);
    return reply.status(201).send(trialClass);
  });

  app.patch<{ Params: TrialParams }>("/admin/leads/:id/trial-classes/:trialClassId", async (request) => {
    return updateTrialClass(request.params.trialClassId, request.body);
  });

  app.post<{ Params: IdParams }>("/admin/leads/:id/follow-ups", async (request, reply) => {
    const followUp = await createFollowUp(request.params.id, request.body);
    return reply.status(201).send(followUp);
  });
}
