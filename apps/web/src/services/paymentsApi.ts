import { apiRequest } from "./apiClient";

export type Payment = {
  id: number;
  description: string;
  amount: string;
  net_amount: string;
  status: string;
  due_date: string;
};

export const paymentsApi = {
  async list() {
    const response = await apiRequest<{ data: Payment[] }>("/payments");
    return response.data;
  }
};

