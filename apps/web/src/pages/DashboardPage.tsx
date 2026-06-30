import { useQuery } from "@tanstack/react-query";
import { AppShell } from "../components/AppShell";
import { MetricCard } from "../components/MetricCard";
import { PageHeader } from "../components/PageHeader";
import { StateBlock } from "../components/StateBlock";
import { metricsApi } from "../services/metricsApi";

export function DashboardPage() {
  const metrics = useQuery({ queryKey: ["metrics", "company"], queryFn: metricsApi.company });

  return (
    <AppShell>
      <PageHeader eyebrow="Operacao comercial" title="Dashboard" />
      {metrics.isLoading ? <StateBlock title="Carregando metricas..." /> : null}
      {metrics.isError ? <StateBlock title="Erro ao carregar metricas" description={metrics.error.message} /> : null}
      {metrics.data ? (
        <section className="metrics-grid">
          <MetricCard label="Alunos ativos" value={metrics.data.students.active} />
          <MetricCard label="Leads" value={metrics.data.commercial.leads} />
          <MetricCard label="Aulas experimentais" value={metrics.data.commercial.trial_classes} />
          <MetricCard label="Receita liquida" value={`R$ ${metrics.data.financial.net_revenue.toFixed(2)}`} />
          <MetricCard label="Inadimplencia" value={`R$ ${metrics.data.financial.overdue_amount.toFixed(2)}`} />
          <MetricCard label="Churn" value={`${metrics.data.students.churn_rate}%`} />
        </section>
      ) : null}
    </AppShell>
  );
}
