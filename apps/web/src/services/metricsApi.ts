import type { CompanyMetricsContract } from "@fitmanager/contracts";
import { apiRequest } from "./apiClient";

export const metricsApi = {
  company() {
    return apiRequest<CompanyMetricsContract>("/metrics/company");
  }
};

