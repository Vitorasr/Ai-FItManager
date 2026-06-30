import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function listLeadsByStatus(academyId: string, status: string) {
  return prisma.lead.findMany({
    where: { academyId, status },
    orderBy: { createdAt: "desc" }
  });
}

export async function findLeadByPhone(phone: string) {
  return prisma.lead.findFirst({
    where: { phone },
    include: {
      trialClass: true,
      followUps: true,
      answers: true
    }
  });
}

export async function listLeadsCreatedInMonth(academyId: string, year: number, month: number) {
  const start = new Date(year, month - 1, 1);
  const end = new Date(year, month, 1);

  return prisma.lead.findMany({
    where: {
      academyId,
      createdAt: {
        gte: start,
        lt: end
      }
    },
    orderBy: { createdAt: "desc" }
  });
}

export async function listScheduledTrialClassesThisWeek(academyId: string, referenceDate = new Date()) {
  const start = new Date(referenceDate);
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - start.getDay());

  const end = new Date(start);
  end.setDate(start.getDate() + 7);

  return prisma.trialClass.findMany({
    where: {
      attended: false,
      scheduledAt: {
        gte: start,
        lt: end
      },
      lead: { academyId }
    },
    include: { lead: true },
    orderBy: { scheduledAt: "asc" }
  });
}

export async function listAttendedTrialLeadsWithoutFollowUp(academyId: string) {
  return prisma.lead.findMany({
    where: {
      academyId,
      trialClass: { attended: true },
      followUps: {
        none: {
          type: "POS_AULA"
        }
      }
    },
    include: {
      trialClass: true,
      followUps: true
    },
    orderBy: { updatedAt: "desc" }
  });
}

export async function calculateConversionRate(academyId: string) {
  const [total, enrolled] = await Promise.all([
    prisma.lead.count({ where: { academyId } }),
    prisma.lead.count({ where: { academyId, status: "MATRICULADO" } })
  ]);

  return {
    total,
    enrolled,
    conversionRate: total > 0 ? Number(((enrolled / total) * 100).toFixed(2)) : 0
  };
}

export async function countLeadsBySource(academyId: string) {
  return prisma.lead.groupBy({
    by: ["source"],
    where: { academyId },
    _count: { _all: true },
    orderBy: { source: "asc" }
  });
}

export async function countLeadsByStatus(academyId: string) {
  return prisma.lead.groupBy({
    by: ["status"],
    where: { academyId },
    _count: { _all: true },
    orderBy: { status: "asc" }
  });
}
