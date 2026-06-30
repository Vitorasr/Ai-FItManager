import { useQuery } from "@tanstack/react-query";
import { AppShell } from "../components/AppShell";
import { MetricCard } from "../components/MetricCard";
import { PageHeader } from "../components/PageHeader";
import { StateBlock } from "../components/StateBlock";
import { metricsApi } from "../services/metricsApi";

export function MetricsPage() {
  const metrics = useQuery({ queryKey: ["metrics", "company"], queryFn: metricsApi.company });

  return (
    <AppShell>
      <PageHeader eyebrow="Gestao" title="Metricas empresariais" />
      {metrics.isLoading ? <StateBlock title="Carregando metricas..." /> : null}
      {metrics.isError ? <StateBlock title="Erro ao carregar metricas" description={metrics.error.message} /> : null}
      {metrics.data ? (
        <>
          <section className="metrics-grid">
            <MetricCard label="Receita bruta" value={`R$ ${metrics.data.financial.gross_revenue.toFixed(2)}`} />
            <MetricCard label="Receita liquida" value={`R$ ${metrics.data.financial.net_revenue.toFixed(2)}`} />
            <MetricCard label="MRR" value={`R$ ${metrics.data.financial.mrr.toFixed(2)}`} />
            <MetricCard label="Ticket medio" value={`R$ ${metrics.data.financial.average_ticket.toFixed(2)}`} />
            <MetricCard label="Lucro liquido" value={`R$ ${metrics.data.financial.net_profit.toFixed(2)}`} />
            <MetricCard label="Margem EBITDA" value={`${metrics.data.financial.ebitda_margin}%`} />
          </section>
        </>
      ) : null}
    </AppShell>
  );
}

