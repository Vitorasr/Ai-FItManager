import { useQuery } from "@tanstack/react-query";
import { AppShell } from "../components/AppShell";
import { PageHeader } from "../components/PageHeader";
import { StateBlock } from "../components/StateBlock";
import { plansApi } from "../services/plansApi";

export function PlansPage() {
  const plans = useQuery({ queryKey: ["plans"], queryFn: plansApi.list });

  return (
    <AppShell>
      <PageHeader eyebrow="Financeiro" title="Planos" />
      {plans.isLoading ? <StateBlock title="Carregando planos..." /> : null}
      {plans.isError ? <StateBlock title="Erro ao carregar planos" description={plans.error.message} /> : null}
      {plans.data?.length === 0 ? <StateBlock title="Nenhum plano cadastrado" /> : null}
      {plans.data && plans.data.length > 0 ? (
        <section className="metrics-grid">
          {plans.data.map((plan) => (
            <div className="metric-card" key={plan.id}>
              <span>{plan.billing_cycle}</span>
              <strong>{plan.name}</strong>
              <p>R$ {Number(plan.price).toFixed(2)}</p>
            </div>
          ))}
        </section>
      ) : null}
    </AppShell>
  );
}

