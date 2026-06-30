import type { AiLeadInput, AiLeadQualificationContract } from "@fitmanager/contracts";

const AI_BASE_URL = import.meta.env.VITE_AI_URL ?? "http://localhost:3344";

export const aiApi = {
  async qualifyLead(input: AiLeadInput) {
    const response = await fetch(`${AI_BASE_URL}/ai/leads/qualify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input)
    });

    if (!response.ok) {
      throw new Error("Falha ao consultar AI Service");
    }

    return (await response.json()) as AiLeadQualificationContract;
  }
};

