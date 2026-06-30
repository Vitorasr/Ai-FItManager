import { apiRequest } from "./apiClient";

export type Plan = {
  id: number;
  name: string;
  price: string;
  billing_cycle: string;
  is_active: boolean;
};

export const plansApi = {
  async list() {
    const response = await apiRequest<{ data: Plan[] }>("/plans");
    return response.data;
  }
};

