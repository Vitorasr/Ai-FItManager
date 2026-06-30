import { z } from "zod";

export const LeadStatusSchema = z.enum([
  "NOVO",
  "FORMULARIO_ENVIADO",
  "FORMULARIO_RESPONDIDO",
  "AULA_AGENDADA",
  "AULA_REALIZADA",
  "FOLLOW_UP_ENVIADO",
  "INTERESSADO",
  "MATRICULADO",
  "PERDIDO"
]);

export const UserRoleSchema = z.enum(["ADMIN", "SECRETARIA", "PROFESSOR"]);
export const LeadSourceSchema = z.enum(["WHATSAPP", "INSTAGRAM", "INDICACAO", "PRESENCIAL", "OUTRO"]);
export const FollowUpTypeSchema = z.enum(["POS_CONTATO", "POS_AULA", "LEMBRETE", "CONVERSAO", "REATIVACAO"]);

export const PublicLeadSchema = z.object({
  academySlug: z.string().trim().min(1).default("matriz"),
  name: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(8).max(32),
  age: z.coerce.number().int().min(3).max(100).optional(),
  source: LeadSourceSchema.default("OUTRO"),
  mainGoal: z.string().trim().min(3).max(1000),
  interestReason: z.string().trim().max(1000).optional(),
  previousExperience: z.string().trim().max(1000).optional(),
  physicalLimitation: z.string().trim().max(1000).optional(),
  availability: z.string().trim().max(500).optional(),
  expectation: z.string().trim().max(1000).optional(),
  questions: z.string().trim().max(1000).optional(),
  notes: z.string().trim().max(1000).optional()
});

export const CreateLeadSchema = PublicLeadSchema.extend({
  status: LeadStatusSchema.optional()
});

export const UpdateLeadSchema = z.object({
  name: z.string().trim().min(2).max(120).optional(),
  phone: z.string().trim().min(8).max(32).optional(),
  age: z.coerce.number().int().min(3).max(100).nullable().optional(),
  status: LeadStatusSchema.optional(),
  source: LeadSourceSchema.optional(),
  mainGoal: z.string().trim().max(1000).nullable().optional(),
  interestReason: z.string().trim().max(1000).nullable().optional(),
  previousExperience: z.string().trim().max(1000).nullable().optional(),
  physicalLimitation: z.string().trim().max(1000).nullable().optional(),
  availability: z.string().trim().max(500).nullable().optional(),
  expectation: z.string().trim().max(1000).nullable().optional(),
  questions: z.string().trim().max(1000).nullable().optional(),
  notes: z.string().trim().max(1000).nullable().optional()
});

export const CreateTrialClassSchema = z.object({
  scheduledAt: z.coerce.date(),
  attended: z.coerce.boolean().default(false),
  teacherNotes: z.string().trim().max(1000).optional()
});

export const UpdateTrialClassSchema = CreateTrialClassSchema.partial();

export const CreateFollowUpSchema = z.object({
  type: FollowUpTypeSchema,
  message: z.string().trim().min(2).max(1500),
  sentAt: z.coerce.date().nullable().optional(),
  response: z.string().trim().max(1500).nullable().optional()
});

export type UserRole = z.infer<typeof UserRoleSchema>;
export type LeadStatus = z.infer<typeof LeadStatusSchema>;
export type LeadSource = z.infer<typeof LeadSourceSchema>;
export type FollowUpType = z.infer<typeof FollowUpTypeSchema>;
export type PublicLeadInput = z.infer<typeof PublicLeadSchema>;
export type CreateLeadInput = z.infer<typeof CreateLeadSchema>;
export type UpdateLeadInput = z.infer<typeof UpdateLeadSchema>;
export type CreateTrialClassInput = z.infer<typeof CreateTrialClassSchema>;
export type CreateFollowUpInput = z.infer<typeof CreateFollowUpSchema>;
