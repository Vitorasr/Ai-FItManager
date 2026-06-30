import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { LeadSource, LeadStatus } from "@jjmvp/shared";
import { AppShell } from "../components/AppShell";
import { PageHeader } from "../components/PageHeader";
import { StateBlock } from "../components/StateBlock";
import { leadSources, leadStatuses, sourceLabels, statusLabels } from "../constants";
import { navigate } from "../router";
import { leadsApi } from "../services/leadsApi";

type SortOrder = "newest" | "oldest";

export function LeadsPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<LeadStatus | "">("");
  const [source, setSource] = useState<LeadSource | "">("");
  const [sortOrder, setSortOrder] = useState<SortOrder>("newest");

  const leads = useQuery({
    queryKey: ["leads", { search, status, source }],
    queryFn: () => leadsApi.listLeads({ search, status, source })
  });

  const sortedLeads = useMemo(() => {
    const rows = [...(leads.data ?? [])];
    return rows.sort((a, b) => {
      const left = new Date(a.createdAt).getTime();
      const right = new Date(b.createdAt).getTime();
      return sortOrder === "newest" ? right - left : left - right;
    });
  }, [leads.data, sortOrder]);

  return (
    <AppShell>
      <PageHeader eyebrow="Pipeline" title="Lista de leads" />
      <section className="filters-bar">
        <input placeholder="Buscar por nome ou telefone" value={search} onChange={(event) => setSearch(event.target.value)} />
        <select value={status} onChange={(event) => setStatus(event.target.value as LeadStatus | "")}>
          <option value="">Todos os status</option>
          {leadStatuses.map((item) => (
            <option key={item} value={item}>
              {statusLabels[item]}
            </option>
          ))}
        </select>
        <select value={source} onChange={(event) => setSource(event.target.value as LeadSource | "")}>
          <option value="">Todas as origens</option>
          {leadSources.map((item) => (
            <option key={item} value={item}>
              {sourceLabels[item]}
            </option>
          ))}
        </select>
        <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value as SortOrder)}>
          <option value="newest">Mais recentes</option>
          <option value="oldest">Mais antigos</option>
        </select>
      </section>

      {leads.isLoading ? <StateBlock title="Carregando leads..." /> : null}
      {leads.isError ? <StateBlock title="Erro ao carregar leads" description={leads.error.message} /> : null}
      {!leads.isLoading && sortedLeads.length === 0 ? <StateBlock title="Nenhum lead encontrado" description="Ajuste os filtros ou aguarde novos formularios." /> : null}

      {sortedLeads.length > 0 ? (
        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>Nome</th>
                <th>Telefone</th>
                <th>Origem</th>
                <th>Status</th>
                <th>Criado em</th>
              </tr>
            </thead>
            <tbody>
              {sortedLeads.map((lead) => (
                <tr key={lead.id} onClick={() => navigate(`/leads/${lead.id}`)}>
                  <td>{lead.name}</td>
                  <td>{lead.phone}</td>
                  <td>{sourceLabels[lead.source]}</td>
                  <td>{statusLabels[lead.status]}</td>
                  <td>{new Date(lead.createdAt).toLocaleDateString("pt-BR")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </AppShell>
  );
}
