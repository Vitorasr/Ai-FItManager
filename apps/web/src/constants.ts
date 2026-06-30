import type { LeadSource, LeadStatus } from "@jjmvp/shared";

export const leadStatuses: LeadStatus[] = [
  "NOVO",
  "FORMULARIO_ENVIADO",
  "FORMULARIO_RESPONDIDO",
  "AULA_AGENDADA",
  "AULA_REALIZADA",
  "FOLLOW_UP_ENVIADO",
  "INTERESSADO",
  "MATRICULADO",
  "PERDIDO"
];

export const kanbanStatuses: LeadStatus[] = [
  "NOVO",
  "FORMULARIO_RESPONDIDO",
  "AULA_AGENDADA",
  "AULA_REALIZADA",
  "FOLLOW_UP_ENVIADO",
  "MATRICULADO",
  "PERDIDO"
];

export const statusLabels: Record<LeadStatus, string> = {
  NOVO: "Novo",
  FORMULARIO_ENVIADO: "Formulario enviado",
  FORMULARIO_RESPONDIDO: "Formulario respondido",
  AULA_AGENDADA: "Aula agendada",
  AULA_REALIZADA: "Aula realizada",
  FOLLOW_UP_ENVIADO: "Follow-up enviado",
  INTERESSADO: "Interessado",
  MATRICULADO: "Matriculado",
  PERDIDO: "Perdido"
};

export const leadSources: LeadSource[] = ["WHATSAPP", "INSTAGRAM", "INDICACAO", "PRESENCIAL", "OUTRO"];

export const sourceLabels: Record<LeadSource, string> = {
  WHATSAPP: "WhatsApp",
  INSTAGRAM: "Instagram",
  INDICACAO: "Indicacao",
  PRESENCIAL: "Presencial",
  OUTRO: "Outro"
};
