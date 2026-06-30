import type { Prisma } from "@prisma/client";
import {
  CreateFollowUpSchema,
  CreateLeadSchema,
  CreateTrialClassSchema,
  LeadSourceSchema,
  LeadStatusSchema,
  type LeadStatus,
  PublicLeadSchema,
  UpdateLeadSchema,
  UpdateTrialClassSchema
} from "@jjmvp/shared";
import { z } from "zod";
import { AppError } from "../../lib/errors.js";
import { prisma } from "../../lib/prisma.js";

const leadInclude = {
  academy: true,
  answers: true,
  trialClass: true,
  followUps: { orderBy: { createdAt: "desc" as const } },
  events: { orderBy: { createdAt: "desc" as const } }
};

function eventMetadata(value: Record<string, unknown> | null) {
  return value ? JSON.stringify(value) : null;
}

export async function createPublicLead(input: unknown) {
  const data = PublicLeadSchema.parse(input);
  const academy = await prisma.academy.findUnique({ where: { slug: data.academySlug } });
  if (!academy) {
    throw new AppError("Academia nao encontrada", 404);
  }

  const lead = await prisma.lead.create({
    data: {
      academyId: academy.id,
      name: data.name,
      phone: data.phone,
      age: data.age,
      source: data.source,
      mainGoal: data.mainGoal,
      interestReason: data.interestReason,
      previousExperience: data.previousExperience,
      physicalLimitation: data.physicalLimitation,
      availability: data.availability,
      expectation: data.expectation,
      questions: data.questions,
      notes: data.notes,
      status: "FORMULARIO_RESPONDIDO",
      answers: {
        create: [
          { questionKey: "mainGoal", questionText: "Objetivo principal", answer: data.mainGoal },
          { questionKey: "interestReason", questionText: "Motivo do interesse", answer: data.interestReason || "Nao informado" },
          { questionKey: "previousExperience", questionText: "Experiencia previa", answer: data.previousExperience || "Nao informado" },
          { questionKey: "physicalLimitation", questionText: "Limitacao fisica", answer: data.physicalLimitation || "Nao informado" },
          { questionKey: "availability", questionText: "Disponibilidade", answer: data.availability || "Nao informado" },
          { questionKey: "expectation", questionText: "Expectativa", answer: data.expectation || "Nao informado" },
          { questionKey: "questions", questionText: "Perguntas", answer: data.questions || "Nao informado" }
        ]
      },
      events: {
        create: [
          { type: "LEAD_CREATED", description: "Lead criado pelo formulario publico", metadata: eventMetadata({ source: data.source }) },
          { type: "STATUS_CHANGED", description: "Status alterado para formulario respondido", metadata: eventMetadata({ from: null, to: "FORMULARIO_RESPONDIDO" }) }
        ]
      }
    },
    include: leadInclude
  });

  return lead;
}

export async function createLead(input: unknown) {
  const data = CreateLeadSchema.parse(input);
  const academy = await prisma.academy.findUnique({ where: { slug: data.academySlug } });
  if (!academy) {
    throw new AppError("Academia nao encontrada", 404);
  }

  return prisma.lead.create({
    data: {
      academyId: academy.id,
      name: data.name,
      phone: data.phone,
      age: data.age,
      source: data.source,
      mainGoal: data.mainGoal,
      interestReason: data.interestReason,
      previousExperience: data.previousExperience,
      physicalLimitation: data.physicalLimitation,
      availability: data.availability,
      expectation: data.expectation,
      questions: data.questions,
      notes: data.notes,
      status: data.status ?? "NOVO",
      answers: {
        create: [
          { questionKey: "mainGoal", questionText: "Objetivo principal", answer: data.mainGoal },
          { questionKey: "previousExperience", questionText: "Experiencia previa", answer: data.previousExperience || "Nao informado" }
        ]
      },
      events: {
        create: { type: "LEAD_CREATED", description: "Lead criado pelo painel admin", metadata: eventMetadata({ source: data.source }) }
      }
    },
    include: leadInclude
  });
}

export async function listLeads(query: unknown) {
  const schema = z.object({
    academySlug: z.string().default("matriz"),
    status: LeadStatusSchema.optional(),
    source: LeadSourceSchema.optional(),
    search: z.string().optional()
  });
  const filters = schema.parse(query);
  const academy = await prisma.academy.findUnique({ where: { slug: filters.academySlug } });
  if (!academy) {
    throw new AppError("Academia nao encontrada", 404);
  }

  const where: Prisma.LeadWhereInput = {
    academyId: academy.id,
    ...(filters.status ? { status: filters.status } : {}),
    ...(filters.source ? { source: filters.source } : {}),
    ...(filters.search
      ? {
          OR: [
            { name: { contains: filters.search } },
            { phone: { contains: filters.search } }
          ]
        }
      : {})
  };

  return prisma.lead.findMany({
    where,
    include: {
      trialClass: true,
      followUps: { orderBy: { createdAt: "desc" }, take: 1 }
    },
    orderBy: { createdAt: "desc" }
  });
}

export async function getLead(id: string) {
  const lead = await prisma.lead.findUnique({ where: { id }, include: leadInclude });
  if (!lead) {
    throw new AppError("Lead nao encontrado", 404);
  }
  return lead;
}

export async function updateLead(id: string, input: unknown) {
  const current = await getLead(id);
  const data = UpdateLeadSchema.parse(input);

  const lead = await prisma.lead.update({
    where: { id },
    data: {
      ...data,
      events:
        data.status && data.status !== current.status
          ? {
              create: {
                type: "STATUS_CHANGED",
                description: `Status alterado de ${current.status} para ${data.status}`,
                metadata: eventMetadata({ from: current.status, to: data.status })
              }
            }
          : {
              create: {
                type: "LEAD_UPDATED",
                description: "Lead atualizado",
                metadata: eventMetadata({ fields: Object.keys(data) })
              }
            }
    },
    include: leadInclude
  });

  return lead;
}

export async function createTrialClass(leadId: string, input: unknown) {
  await getLead(leadId);
  const data = CreateTrialClassSchema.parse(input);
  const nextStatus = data.attended ? "AULA_REALIZADA" : "AULA_AGENDADA";

  return prisma.$transaction(async (tx) => {
    const trialClass = await tx.trialClass.upsert({
      where: { leadId },
      create: {
        leadId,
        scheduledAt: data.scheduledAt,
        attended: data.attended,
        teacherNotes: data.teacherNotes
      },
      update: {
        scheduledAt: data.scheduledAt,
        attended: data.attended,
        teacherNotes: data.teacherNotes
      }
    });

    await tx.lead.update({
      where: { id: leadId },
      data: {
        status: nextStatus,
        events: {
          create: [
            { type: "TRIAL_CLASS_CREATED", description: "Aula experimental registrada", metadata: eventMetadata({ trialClassId: trialClass.id }) },
            { type: "STATUS_CHANGED", description: `Status alterado para ${nextStatus}`, metadata: eventMetadata({ to: nextStatus }) }
          ]
        }
      }
    });

    return trialClass;
  });
}

export async function updateTrialClass(id: string, input: unknown) {
  const data = UpdateTrialClassSchema.parse(input);
  const existing = await prisma.trialClass.findUnique({ where: { id } });
  if (!existing) {
    throw new AppError("Aula experimental nao encontrada", 404);
  }

  const nextStatus = data.attended ? "AULA_REALIZADA" : undefined;
  return prisma.$transaction(async (tx) => {
    const trialClass = await tx.trialClass.update({ where: { id }, data });
    await tx.lead.update({
      where: { id: existing.leadId },
      data: {
        ...(nextStatus ? { status: nextStatus } : {}),
        events: {
          create: { type: "TRIAL_CLASS_UPDATED", description: "Aula experimental atualizada", metadata: eventMetadata({ trialClassId: id, attended: data.attended }) }
        }
      }
    });
    return trialClass;
  });
}

export async function createFollowUp(leadId: string, input: unknown) {
  await getLead(leadId);
  const data = CreateFollowUpSchema.parse(input);

  return prisma.$transaction(async (tx) => {
    const followUp = await tx.followUp.create({ data: { leadId, ...data } });
    await tx.lead.update({
      where: { id: leadId },
      data: {
        status: "FOLLOW_UP_ENVIADO",
        events: {
          create: [
            { type: "FOLLOW_UP_CREATED", description: "Follow-up registrado", metadata: eventMetadata({ followUpId: followUp.id, type: data.type }) },
            { type: "STATUS_CHANGED", description: "Status alterado para follow-up enviado", metadata: eventMetadata({ to: "FOLLOW_UP_ENVIADO" }) }
          ]
        }
      }
    });
    return followUp;
  });
}

export async function getMetrics(academySlug = "matriz") {
  const academy = await prisma.academy.findUnique({ where: { slug: academySlug } });
  if (!academy) {
    throw new AppError("Academia nao encontrada", 404);
  }

  const [total, statusGroups, scheduledClasses, completedClasses] = await Promise.all([
    prisma.lead.count({ where: { academyId: academy.id } }),
    prisma.lead.groupBy({
      by: ["status"],
      where: { academyId: academy.id },
      _count: { _all: true }
    }),
    prisma.trialClass.count({
      where: { lead: { academyId: academy.id }, attended: false }
    }),
    prisma.trialClass.count({
      where: { lead: { academyId: academy.id }, attended: true }
    })
  ]);

  const byStatus = Object.fromEntries(statusGroups.map((item) => [item.status, item._count._all]));
  const enrolled = byStatus.MATRICULADO ?? 0;

  return {
    total,
    scheduledClasses,
    completedClasses,
    enrolled,
    lost: byStatus.PERDIDO ?? 0,
    conversionRate: total > 0 ? Number(((enrolled / total) * 100).toFixed(2)) : 0,
    byStatus
  };
}
