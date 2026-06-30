import { useQuery } from "@tanstack/react-query";
import { AppShell } from "../components/AppShell";
import { PageHeader } from "../components/PageHeader";
import { StateBlock } from "../components/StateBlock";
import { leadsApi } from "../services/leadsApi";

export function LeadsPage() {
  const leads = useQuery({ queryKey: ["leads"], queryFn: leadsApi.list });

  return (
    <AppShell>
      <PageHeader eyebrow="Comercial" title="Leads" />
      {leads.isLoading ? <StateBlock title="Carregando leads..." /> : null}
      {leads.isError ? <StateBlock title="Erro ao carregar leads" description={leads.error.message} /> : null}
      {leads.data?.length === 0 ? <StateBlock title="Nenhum lead cadastrado" description="A API Laravel ja esta pronta para receber novos leads." /> : null}
      {leads.data && leads.data.length > 0 ? (
        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>Nome</th>
                <th>Telefone</th>
                <th>Status</th>
                <th>Origem</th>
                <th>Objetivo</th>
              </tr>
            </thead>
            <tbody>
              {leads.data.map((lead) => (
                <tr key={String(lead.id)}>
                  <td>{lead.name}</td>
                  <td>{lead.phone}</td>
                  <td>{lead.status}</td>
                  <td>{lead.source ?? "-"}</td>
                  <td>{lead.mainGoal ?? "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </AppShell>
  );
}

