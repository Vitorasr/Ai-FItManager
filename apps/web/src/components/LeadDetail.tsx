import { CalendarPlus, MessageSquarePlus, Save } from "lucide-react";
import type { LeadStatus } from "@jjmvp/shared";
import type React from "react";
import { statusLabels, leadStatuses } from "../constants";
import type { Lead } from "../types";

type FollowUpType = "POS_CONTATO" | "POS_AULA" | "LEMBRETE" | "CONVERSAO" | "REATIVACAO";

type LeadDetailProps = {
  lead: Lead | null;
  onStatusChange: (status: LeadStatus) => void;
  onCreateTrialClass: (input: { scheduledAt: string; attended: boolean; teacherNotes?: string }) => void;
  onCreateFollowUp: (input: { type: FollowUpType; message: string; response?: string }) => void;
};

export function LeadDetail({ lead, onStatusChange, onCreateTrialClass, onCreateFollowUp }: LeadDetailProps) {
  if (!lead) {
    return <aside className="detail-panel empty">Selecione um lead para ver detalhes.</aside>;
  }

  function submitTrialClass(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    onCreateTrialClass({
      scheduledAt: String(form.get("scheduledAt")),
      attended: form.get("attended") === "on",
      teacherNotes: String(form.get("teacherNotes") || "")
    });
    event.currentTarget.reset();
  }

  function submitFollowUp(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    onCreateFollowUp({
      type: String(form.get("type")) as FollowUpType,
      message: String(form.get("message")),
      response: String(form.get("response") || "")
    });
    event.currentTarget.reset();
  }

  return (
    <aside className="detail-panel">
      <div className="detail-header">
        <div>
          <h2>{lead.name}</h2>
          <p>{lead.phone}</p>
        </div>
        <select value={lead.status} onChange={(event) => onStatusChange(event.target.value as LeadStatus)}>
          {leadStatuses.map((status) => (
            <option key={status} value={status}>
              {statusLabels[status]}
            </option>
          ))}
        </select>
      </div>

      <dl className="lead-data">
        <div>
          <dt>Objetivo</dt>
          <dd>{lead.mainGoal || "Nao informado"}</dd>
        </div>
        <div>
          <dt>Idade</dt>
          <dd>{lead.age || "Nao informada"}</dd>
        </div>
        <div>
          <dt>Origem</dt>
          <dd>{lead.source || "Nao informada"}</dd>
        </div>
        <div>
          <dt>Disponibilidade</dt>
          <dd>{lead.availability || "Nao informada"}</dd>
        </div>
      </dl>

      <section>
        <h3>Respostas</h3>
        <div className="timeline">
          {(lead.answers ?? []).map((answer) => (
            <div key={answer.id}>
              <strong>{answer.questionText}</strong>
              <p>{answer.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3>Aula experimental</h3>
        <form className="stack-form" onSubmit={submitTrialClass}>
          <input name="scheduledAt" type="datetime-local" required />
          <label className="inline-check">
            <input name="attended" type="checkbox" /> Aula realizada
          </label>
          <textarea name="teacherNotes" placeholder="Observacoes do professor" />
          <button type="submit">
            <CalendarPlus size={16} /> Registrar aula
          </button>
        </form>
        <div className="timeline">
          {lead.trialClass ? (
            <div>
              <strong>{new Date(lead.trialClass.scheduledAt).toLocaleString("pt-BR")}</strong>
              <p>{lead.trialClass.attended ? "Realizada" : "Agendada"}</p>
              {lead.trialClass.teacherNotes ? <p>{lead.trialClass.teacherNotes}</p> : null}
            </div>
          ) : null}
        </div>
      </section>

      <section>
        <h3>Follow-up</h3>
        <form className="stack-form" onSubmit={submitFollowUp}>
          <select name="type" defaultValue="POS_CONTATO">
            <option value="POS_CONTATO">Pos-contato</option>
            <option value="POS_AULA">Pos-aula</option>
            <option value="LEMBRETE">Lembrete</option>
            <option value="CONVERSAO">Conversao</option>
            <option value="REATIVACAO">Reativacao</option>
          </select>
          <textarea name="message" placeholder="Mensagem ou resultado do contato" required />
          <textarea name="response" placeholder="Resposta do interessado" />
          <button type="submit">
            <MessageSquarePlus size={16} /> Registrar follow-up
          </button>
        </form>
        <div className="timeline">
          {lead.followUps.map((followUp) => (
            <div key={followUp.id}>
              <strong>{followUp.type}</strong>
              <p>{followUp.message}</p>
              {followUp.response ? <p>{followUp.response}</p> : null}
            </div>
          ))}
        </div>
      </section>

      <button className="secondary-button" type="button" onClick={() => onStatusChange("MATRICULADO")}>
        <Save size={16} /> Marcar como matriculado
      </button>
    </aside>
  );
}
