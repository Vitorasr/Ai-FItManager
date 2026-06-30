import {
  AiFollowUpSuggestionContractSchema,
  AiLeadQualificationContractSchema,
  type AiLeadInput
} from "@fitmanager/contracts";
import type { AiProvider } from "./ai-provider.js";

export class MockProvider implements AiProvider {
  async summarizeLead(input: AiLeadInput): Promise<{ summary: string }> {
    return {
      summary: `Lead ${input.lead.name} interessado em ${input.lead.mainGoal ?? "jiu-jitsu"}, com disponibilidade ${input.lead.availability ?? "nao informada"}.`
    };
  }

  async qualifyLead(input: AiLeadInput) {
    const hasGoal = Boolean(input.lead.mainGoal);
    const hasAvailability = Boolean(input.lead.availability);
    const score = hasGoal && hasAvailability ? 82 : hasGoal ? 62 : 45;

    return AiLeadQualificationContractSchema.parse({
      summary: `Lead ${input.lead.name} ${hasGoal ? `interessado em ${input.lead.mainGoal}` : "com objetivo ainda pouco claro"}.`,
      score,
      temperature: score >= 75 ? "QUENTE" : score >= 50 ? "MORNO" : "FRIO",
      suggestedNextAction: score >= 75 ? "Agendar aula experimental" : "Coletar mais informacoes antes de ofertar aula",
      suggestedMessage: `Ola, ${input.lead.name}! Vi seu interesse em comecar no jiu-jitsu. Podemos conversar para encontrar o melhor horario para uma aula experimental?`,
      riskFlags: input.lead.physicalLimitation ? ["limitacao fisica informada"] : [],
      reasons: [
        ...(hasGoal ? ["Objetivo informado"] : ["Objetivo ausente"]),
        ...(hasAvailability ? ["Disponibilidade informada"] : ["Disponibilidade ausente"]),
        "Interesse compativel com abordagem comercial inicial"
      ]
    });
  }

  async suggestFollowUp(input: AiLeadInput) {
    return AiFollowUpSuggestionContractSchema.parse({
      suggestedMessage: `Ola, ${input.lead.name}! Passando para saber se voce quer agendar sua aula experimental de jiu-jitsu nesta semana.`,
      recommendedChannel: "WHATSAPP",
      objective: "Retomar contato e tentar agendar aula experimental",
      reasons: ["Lead ja demonstrou interesse", "WhatsApp costuma ser canal direto para follow-up"]
    });
  }

  async answerBotMessage(input: { message: string; academyId: string; channel: string }) {
    return {
      reply: `Recebi sua mensagem para a academia ${input.academyId}. Um atendente pode validar os detalhes antes de confirmar qualquer informacao operacional.`
    };
  }
}

