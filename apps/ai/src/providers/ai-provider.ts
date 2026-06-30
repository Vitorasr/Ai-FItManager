import type { AiLeadInput, AiLeadQualificationContract, AiFollowUpSuggestionContract } from "@fitmanager/contracts";

export interface AiProvider {
  summarizeLead(input: AiLeadInput): Promise<{ summary: string }>;
  qualifyLead(input: AiLeadInput): Promise<AiLeadQualificationContract>;
  suggestFollowUp(input: AiLeadInput): Promise<AiFollowUpSuggestionContract>;
  answerBotMessage(input: { message: string; academyId: string; channel: string }): Promise<{ reply: string }>;
}

