import type { AiFollowUpSuggestionContract, AiLeadInput, AiLeadQualificationContract } from "@fitmanager/contracts";
import type { AiProvider } from "./ai-provider.js";
import { ProviderError } from "../lib/errors.js";

export class OllamaProvider implements AiProvider {
  async summarizeLead(_input: AiLeadInput): Promise<{ summary: string }> {
    throw new ProviderError("Ollama provider ainda nao foi implementado.");
  }

  async qualifyLead(_input: AiLeadInput): Promise<AiLeadQualificationContract> {
    throw new ProviderError("Ollama provider ainda nao foi implementado.");
  }

  async suggestFollowUp(_input: AiLeadInput): Promise<AiFollowUpSuggestionContract> {
    throw new ProviderError("Ollama provider ainda nao foi implementado.");
  }

  async answerBotMessage(_input: { message: string; academyId: string; channel: string }): Promise<{ reply: string }> {
    throw new ProviderError("Ollama provider ainda nao foi implementado.");
  }
}
