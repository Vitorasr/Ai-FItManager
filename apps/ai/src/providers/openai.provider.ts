import type { AiFollowUpSuggestionContract, AiLeadInput, AiLeadQualificationContract } from "@fitmanager/contracts";
import type { AiProvider } from "./ai-provider.js";
import { ProviderError } from "../lib/errors.js";

export class OpenAiProvider implements AiProvider {
  async summarizeLead(_input: AiLeadInput): Promise<{ summary: string }> {
    throw new ProviderError("OpenAI provider futuro. Configure credenciais e implemente chamadas antes de usar.");
  }

  async qualifyLead(_input: AiLeadInput): Promise<AiLeadQualificationContract> {
    throw new ProviderError("OpenAI provider futuro. Configure credenciais e implemente chamadas antes de usar.");
  }

  async suggestFollowUp(_input: AiLeadInput): Promise<AiFollowUpSuggestionContract> {
    throw new ProviderError("OpenAI provider futuro. Configure credenciais e implemente chamadas antes de usar.");
  }

  async answerBotMessage(_input: { message: string; academyId: string; channel: string }): Promise<{ reply: string }> {
    throw new ProviderError("OpenAI provider futuro. Configure credenciais e implemente chamadas antes de usar.");
  }
}
