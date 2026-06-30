import type { LeadStatus } from "@jjmvp/shared";
import { statusLabels } from "../constants";
import type { Lead } from "../types";

type KanbanBoardProps = {
  leads: Lead[];
  statuses: LeadStatus[];
  selectedLeadId?: string;
  onSelectLead: (lead: Lead) => void;
  onMoveLead: (lead: Lead, status: LeadStatus) => void;
};

export function KanbanBoard({ leads, statuses, selectedLeadId, onSelectLead, onMoveLead }: KanbanBoardProps) {
  return (
    <div className="kanban">
      {statuses.map((status) => {
        const columnLeads = leads.filter((lead) => lead.status === status);
        return (
          <section className="kanban-column" key={status}>
            <header>
              <h3>{statusLabels[status]}</h3>
              <span>{columnLeads.length}</span>
            </header>
            <div className="kanban-list">
              {columnLeads.map((lead) => (
                <button
                  className={`lead-card ${selectedLeadId === lead.id ? "selected" : ""}`}
                  key={lead.id}
                  onClick={() => onSelectLead(lead)}
                  type="button"
                >
                  <strong>{lead.name}</strong>
                  <span>{lead.phone}</span>
                  <small>{lead.availability || lead.source || "Sem origem"}</small>
                  <select
                    aria-label="Mover status"
                    value={lead.status}
                    onClick={(event) => event.stopPropagation()}
                    onChange={(event) => onMoveLead(lead, event.target.value as LeadStatus)}
                  >
                    {statuses.map((option) => (
                      <option key={option} value={option}>
                        {statusLabels[option]}
                      </option>
                    ))}
                  </select>
                </button>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
