import type { StudentContract } from "@fitmanager/contracts";
import { apiRequest } from "./apiClient";

export const studentsApi = {
  async list() {
    const response = await apiRequest<{ data: StudentContract[] }>("/students");
    return response.data;
  }
};

