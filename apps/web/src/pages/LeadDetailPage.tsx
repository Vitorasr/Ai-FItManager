import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Copy, MessageSquare, Save } from "lucide-react";
import type { LeadStatus } from "@jjmvp/shared";
import { AppShell } from "../components/AppShell";
import { PageHeader } from "../components/PageHeader";
import { StateBlock } from "../components/StateBlock";
import { leadStatuses, statusLabels } from "../constants";
import { navigate } from "../router";
import { leadsApi } from "../services/leadsApi";

type LeadDetailPageProps = {
  id: string;
};

function buildWhatsAppMessage(name: string) {
  return `Ola, ${name}! Aqui e da academia de jiu-jitsu. Recebemos seu formulario e queremos te orientar sobre a aula experimental. Qual horario fica melhor para conversarmos?`;
}

export function LeadDetailPage({ id }: LeadDetailPageProps) {
  const queryClient = useQueryClient();
  const [copyState, setCopyState] = useState("Copiar mensagem");
  const lead = useQuery({ queryKey: ["lead", id], queryFn: () => leadsApi.getLead(id) });

  const invalidate = async () => {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["lead", id] }),
      queryClient.invalidateQueries({ queryKey: ["leads"] }),
      queryClient.invalidateQueries({ queryKey: ["metrics"] })
    ]);
  };

  const updateStatus = useMutation({
    mutationFn: (status: LeadStatus) => leadsApi.updateLead(id, { status }),
    onSuccess: invalidate
  });

  const createTrial = useMutation({
    mutationFn: () =>
      leadsApi.createTrialClass(id, {
        scheduledAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
        attended: false,
        teacherNotes: ""
      }),
    onSuccess: invalidate
  });

  const createFollowUp = useMutation({
    mutationFn: () =>
      leadsApi.createFollowUp(id, {
        type: "POS_CONTATO",
        message: "Contato manual registrado pelo painel.",
        sentAt: new Date(),
        response: ""
      }),
    onSuccess: invalidate
  });

  const whatsappMessage = useMemo(() => (lead.data ? buildWhatsAppMessage(lead.data.name) : ""), [lead.data]);

  async function copyMessage() {
    await navigator.clipboard.writeText(whatsappMessage);
    setCopyState("Mensagem copiada");
    window.setTimeout(() => setCopyState("Copiar mensagem"), 1800);
  }

  return (
    <AppShell>
      <PageHeader
        eyebrow="Detalhe do lead"
        title={lead.data?.name ?? "Lead"}
        action={<button className="outline-button" type="button" onClick={() => navigate("/leads")}>Voltar</button>}
      />

      {lead.isLoading ? <StateBlock title="Carregando lead..." /> : null}
      {lead.isError ? <StateBlock title="Erro ao carregar lead" description={lead.error.message} /> : null}
      {!lead.data && !lead.isLoading ? <StateBlock title="Lead nao encontrado" /> : null}

      {lead.data ? (
        <div className="detail-layout">
          <section className="detail-main">
            <div className="data-grid">
              <Info label="Telefone" value={lead.data.phone} />
              <Info label="Origem" value={lead.data.source} />
              <Info label="Status" value={statusLabels[lead.data.status]} />
              <Info label="Disponibilidade" value={lead.data.availability || "Nao informada"} />
              <Info label="Objetivo" value={lead.data.mainGoal || "Nao informado"} />
              <Info label="Experiencia" value={lead.data.previousExperience || "Nao informada"} />
              <Info label="Limitacao/cuidado" value={lead.data.physicalLimitation || "Nao informado"} />
              <Info label="Expectativa" value={lead.data.expectation || "Nao informada"} />
            </div>

            <section className="panel">
              <h2>Respostas do formulario</h2>
              <div className="timeline">
                {(lead.data.answers ?? []).map((answer) => (
                  <div key={answer.id}>
                    <strong>{answer.questionText}</strong>
                    <p>{answer.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="panel">
              <h2>Historico de eventos</h2>
              <div className="timeline">
                {(lead.data.events ?? []).map((event) => (
                  <div key={event.id}>
                    <strong>{event.type}</strong>
                    <p>{event.description}</p>
                    <small>{new Date(event.createdAt).toLocaleString("pt-BR")}</small>
                  </div>
                ))}
              </div>
            </section>
          </section>

          <aside className="detail-side">
            <section className="panel">
              <h2>Acoes</h2>
              <label>
                Mudar status
                <select value={lead.data.status} onChange={(event) => updateStatus.mutate(event.target.value as LeadStatus)}>
                  {leadStatuses.map((status) => (
                    <option key={status} value={status}>
                      {statusLabels[status]}
                    </option>
                  ))}
                </select>
              </label>
              <button type="button" onClick={() => createTrial.mutate()}>
                <Save size={16} /> Agendar aula para amanha
              </button>
              <button type="button" onClick={() => createFollowUp.mutate()}>
                <MessageSquare size={16} /> Registrar follow-up
              </button>
              <button className="outline-button" type="button" onClick={copyMessage}>
                <Copy size={16} /> {copyState}
              </button>
            </section>

            <section className="panel">
              <h2>Aula experimental</h2>
              {lead.data.trialClass ? (
                <div className="timeline">
                  <div>
                    <strong>{new Date(lead.data.trialClass.scheduledAt).toLocaleString("pt-BR")}</strong>
                    <p>{lead.data.trialClass.attended ? "Realizada" : "Agendada"}</p>
                    {lead.data.trialClass.teacherNotes ? <p>{lead.data.trialClass.teacherNotes}</p> : null}
                  </div>
                </div>
              ) : (
                <StateBlock title="Sem aula registrada" />
              )}
            </section>

            <section className="panel">
              <h2>Follow-ups</h2>
              {lead.data.followUps.length > 0 ? (
                <div className="timeline">
                  {lead.data.followUps.map((followUp) => (
                    <div key={followUp.id}>
                      <strong>{followUp.type}</strong>
                      <p>{followUp.message}</p>
                      {followUp.response ? <p>{followUp.response}</p> : null}
                    </div>
                  ))}
                </div>
              ) : (
                <StateBlock title="Nenhum follow-up registrado" />
              )}
            </section>
          </aside>
        </div>
      ) : null}
    </AppShell>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="info-box">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
