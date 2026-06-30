import { z } from "zod";

export const LeadContractSchema = z.object({
  id: z.union([z.number(), z.string()]),
  academyId: z.union([z.number(), z.string()]).optional(),
  name: z.string().min(1),
  age: z.number().int().positive().nullable().optional(),
  phone: z.string().min(1),
  source: z.string().nullable().optional(),
  status: z.string().min(1),
  mainGoal: z.string().nullable().optional(),
  interestReason: z.string().nullable().optional(),
  previousExperience: z.string().nullable().optional(),
  physicalLimitation: z.string().nullable().optional(),
  availability: z.string().nullable().optional(),
  expectation: z.string().nullable().optional(),
  questions: z.string().nullable().optional(),
  notes: z.string().nullable().optional()
});

export const StudentContractSchema = z.object({
  id: z.union([z.number(), z.string()]),
  academyId: z.union([z.number(), z.string()]).optional(),
  leadId: z.union([z.number(), z.string()]).nullable().optional(),
  name: z.string().min(1),
  phone: z.string().min(1),
  email: z.string().email().nullable().optional(),
  birthDate: z.string().nullable().optional(),
  status: z.string().min(1),
  startedAt: z.string().nullable().optional(),
  cancelledAt: z.string().nullable().optional(),
  notes: z.string().nullable().optional()
});

export const CompanyMetricsContractSchema = z.object({
  students: z.object({
    total_enrolled: z.number(),
    active: z.number(),
    inactive: z.number(),
    new_this_month: z.number(),
    cancelled_this_month: z.number(),
    churn_rate: z.number()
  }),
  commercial: z.object({
    leads: z.number(),
    trial_classes: z.number(),
    lead_to_trial_rate: z.number(),
    trial_to_enrollment_rate: z.number(),
    lead_to_enrollment_rate: z.number()
  }),
  financial: z.object({
    gross_revenue: z.number(),
    net_revenue: z.number(),
    mrr: z.number(),
    average_ticket: z.number(),
    accounts_receivable: z.number(),
    overdue_amount: z.number(),
    delinquency_rate: z.number(),
    expenses: z.number(),
    net_profit: z.number(),
    ebitda: z.number(),
    ebitda_margin: z.number(),
    roi: z.number()
  })
});

export const AiLeadInputSchema = z.object({
  lead: z.object({
    id: z.string(),
    name: z.string(),
    age: z.number().int().positive().optional(),
    source: z.string().optional(),
    status: z.string().optional(),
    mainGoal: z.string().optional(),
    interestReason: z.string().optional(),
    previousExperience: z.string().optional(),
    physicalLimitation: z.string().optional(),
    availability: z.string().optional(),
    expectation: z.string().optional()
  }),
  academy: z.object({
    id: z.string(),
    name: z.string(),
    tone: z.string().optional()
  })
});

export const AiLeadQualificationContractSchema = z.object({
  summary: z.string(),
  score: z.number().min(0).max(100),
  temperature: z.enum(["FRIO", "MORNO", "QUENTE"]),
  suggestedNextAction: z.string(),
  suggestedMessage: z.string(),
  riskFlags: z.array(z.string()),
  reasons: z.array(z.string())
});

export const AiFollowUpSuggestionContractSchema = z.object({
  suggestedMessage: z.string(),
  recommendedChannel: z.enum(["WHATSAPP", "PHONE", "EMAIL", "IN_PERSON"]),
  objective: z.string(),
  reasons: z.array(z.string())
});

export const BotMessageContractSchema = z.object({
  message: z.string().min(1),
  userId: z.string().optional(),
  academyId: z.string(),
  channel: z.string().default("WEB")
});

export type LeadContract = z.infer<typeof LeadContractSchema>;
export type StudentContract = z.infer<typeof StudentContractSchema>;
export type CompanyMetricsContract = z.infer<typeof CompanyMetricsContractSchema>;
export type AiLeadInput = z.infer<typeof AiLeadInputSchema>;
export type AiLeadQualificationContract = z.infer<typeof AiLeadQualificationContractSchema>;
export type AiFollowUpSuggestionContract = z.infer<typeof AiFollowUpSuggestionContractSchema>;
export type BotMessageContract = z.infer<typeof BotMessageContractSchema>;

