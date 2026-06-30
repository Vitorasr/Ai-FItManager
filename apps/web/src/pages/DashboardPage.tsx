import { useQuery } from "@tanstack/react-query";
import { AppShell } from "../components/AppShell";
import { MetricCard } from "../components/MetricCard";
import { PageHeader } from "../components/PageHeader";
import { StateBlock } from "../components/StateBlock";
import { leadsApi } from "../services/leadsApi";

export function DashboardPage() {
  const metrics = useQuery({ queryKey: ["metrics"], queryFn: leadsApi.getMetrics });

  return (
    <AppShell>
      <PageHeader eyebrow="Operacao comercial" title="Dashboard" />
      {metrics.isLoading ? <StateBlock title="Carregando metricas..." /> : null}
      {metrics.isError ? <StateBlock title="Erro ao carregar metricas" description={metrics.error.message} /> : null}
      {metrics.data ? (
        <section className="metrics-grid">
          <MetricCard label="Interessados" value={metrics.data.total} />
          <MetricCard label="Aulas agendadas" value={metrics.data.scheduledClasses} />
          <MetricCard label="Aulas realizadas" value={metrics.data.completedClasses} />
          <MetricCard label="Matriculados" value={metrics.data.enrolled} />
          <MetricCard label="Perdidos" value={metrics.data.lost} />
          <MetricCard label="Conversao" value={`${metrics.data.conversionRate}%`} />
        </section>
      ) : null}
    </AppShell>
  );
}
