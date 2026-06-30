import { useQuery } from "@tanstack/react-query";
import { AppShell } from "../components/AppShell";
import { PageHeader } from "../components/PageHeader";
import { StateBlock } from "../components/StateBlock";
import { paymentsApi } from "../services/paymentsApi";

export function PaymentsPage() {
  const payments = useQuery({ queryKey: ["payments"], queryFn: paymentsApi.list });

  return (
    <AppShell>
      <PageHeader eyebrow="Financeiro" title="Pagamentos" />
      {payments.isLoading ? <StateBlock title="Carregando pagamentos..." /> : null}
      {payments.isError ? <StateBlock title="Erro ao carregar pagamentos" description={payments.error.message} /> : null}
      {payments.data?.length === 0 ? <StateBlock title="Nenhum pagamento cadastrado" /> : null}
      {payments.data && payments.data.length > 0 ? (
        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>Descricao</th>
                <th>Status</th>
                <th>Vencimento</th>
                <th>Liquido</th>
              </tr>
            </thead>
            <tbody>
              {payments.data.map((payment) => (
                <tr key={payment.id}>
                  <td>{payment.description}</td>
                  <td>{payment.status}</td>
                  <td>{payment.due_date}</td>
                  <td>R$ {Number(payment.net_amount).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </AppShell>
  );
}

