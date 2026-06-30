import type { LeadContract } from "@fitmanager/contracts";
import { apiRequest } from "./apiClient";

type ApiCollection<T> = { data: T[] };
type ApiResource<T> = { data: T };

export type CreateLeadInput = {
  academy_id: number;
  name: string;
  age?: number;
  phone: string;
  source?: string;
  status?: string;
  main_goal?: string;
  interest_reason?: string;
  previous_experience?: string;
  physical_limitation?: string;
  availability?: string;
  expectation?: string;
  questions?: string;
  notes?: string;
};

export const leadsApi = {
  async list() {
    const response = await apiRequest<ApiCollection<LeadContract>>("/leads");
    return response.data;
  },
  async create(input: CreateLeadInput) {
    const response = await apiRequest<ApiResource<LeadContract>>("/leads", {
      method: "POST",
      body: JSON.stringify(input)
    });
    return response.data;
  }
};

