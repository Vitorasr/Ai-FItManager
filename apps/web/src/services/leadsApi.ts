import type { CreateFollowUpInput, CreateTrialClassInput, LeadSource, LeadStatus, PublicLeadInput, UpdateLeadInput } from "@jjmvp/shared";
import type { FollowUp, Lead, Metrics, TrialClass } from "../types";
import { apiRequest } from "./apiClient";

export type ListLeadsParams = {
  search?: string;
  status?: LeadStatus | "";
  source?: LeadSource | "";
};

function toQuery(params: ListLeadsParams = {}) {
  const query = new URLSearchParams();
  if (params.search) query.set("search", params.search);
  if (params.status) query.set("status", params.status);
  if (params.source) query.set("source", params.source);
  const value = query.toString();
  return value ? `?${value}` : "";
}

export const leadsApi = {
  createPublicLead(input: PublicLeadInput) {
    return apiRequest<Lead>("/public/leads", { method: "POST", body: JSON.stringify(input) });
  },
  listLeads(params?: ListLeadsParams) {
    return apiRequest<Lead[]>(`/admin/leads${toQuery(params)}`);
  },
  getLead(id: string) {
    return apiRequest<Lead>(`/admin/leads/${id}`);
  },
  updateLead(id: string, input: UpdateLeadInput | { status: LeadStatus }) {
    return apiRequest<Lead>(`/admin/leads/${id}`, { method: "PATCH", body: JSON.stringify(input) });
  },
  getMetrics() {
    return apiRequest<Metrics>("/admin/metrics");
  },
  createTrialClass(leadId: string, input: CreateTrialClassInput) {
    return apiRequest<TrialClass>(`/admin/leads/${leadId}/trial-classes`, {
      method: "POST",
      body: JSON.stringify(input)
    });
  },
  createFollowUp(leadId: string, input: CreateFollowUpInput) {
    return apiRequest<FollowUp>(`/admin/leads/${leadId}/follow-ups`, {
      method: "POST",
      body: JSON.stringify(input)
    });
  }
};
