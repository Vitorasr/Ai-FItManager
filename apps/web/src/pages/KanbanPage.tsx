import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { LeadStatus } from "@jjmvp/shared";
import { AppShell } from "../components/AppShell";
import { KanbanBoard } from "../components/KanbanBoard";
import { PageHeader } from "../components/PageHeader";
import { StateBlock } from "../components/StateBlock";
import { kanbanStatuses } from "../constants";
import { navigate } from "../router";
import { leadsApi } from "../services/leadsApi";
import type { Lead } from "../types";

export function KanbanPage() {
  const queryClient = useQueryClient();
  const leads = useQuery({ queryKey: ["leads", "kanban"], queryFn: () => leadsApi.listLeads() });
  const updateStatus = useMutation({
    mutationFn: ({ lead, status }: { lead: Lead; status: LeadStatus }) => leadsApi.updateLead(lead.id, { status }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["leads"] })
  });

  return (
    <AppShell>
      <PageHeader eyebrow="Acompanhamento" title="Kanban por status" />
      {leads.isLoading ? <StateBlock title="Carregando kanban..." /> : null}
      {leads.isError ? <StateBlock title="Erro ao carregar kanban" description={leads.error.message} /> : null}
      {leads.data?.length === 0 ? <StateBlock title="Nenhum lead no quadro" /> : null}
      {leads.data ? (
        <KanbanBoard
          leads={leads.data}
          statuses={kanbanStatuses}
          onSelectLead={(lead) => navigate(`/leads/${lead.id}`)}
          onMoveLead={(lead, status) => updateStatus.mutate({ lead, status })}
        />
      ) : null}
    </AppShell>
  );
}
