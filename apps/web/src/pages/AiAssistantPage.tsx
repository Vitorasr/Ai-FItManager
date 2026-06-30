import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { AppShell } from "../components/AppShell";
import { PageHeader } from "../components/PageHeader";
import { StateBlock } from "../components/StateBlock";
import { aiApi } from "../services/aiApi";

export function AiAssistantPage() {
  const [name, setName] = useState("Joao");
  const [goal, setGoal] = useState("defesa pessoal");
  const mutation = useMutation({
    mutationFn: () =>
      aiApi.qualifyLead({
        lead: {
          id: "lead_preview",
          name,
          age: 28,
          source: "INSTAGRAM",
          status: "FORMULARIO_RESPONDIDO",
          mainGoal: goal,
          interestReason: "quer comecar jiu-jitsu",
          previousExperience: "nenhuma",
          availability: "noite",
          expectation: "melhorar condicionamento"
        },
        academy: {
          id: "academy_preview",
          name: "Academia Matriz",
          tone: "profissional, direto e acolhedor"
        }
      })
  });

  return (
    <AppShell>
      <PageHeader eyebrow="AI Core" title="Assistente de IA" />
      <section className="panel stack-form">
        <label>
          Nome do lead
          <input value={name} onChange={(event) => setName(event.target.value)} />
        </label>
        <label>
          Objetivo
          <input value={goal} onChange={(event) => setGoal(event.target.value)} />
        </label>
        <button type="button" onClick={() => mutation.mutate()}>
          Qualificar lead
        </button>
      </section>
      {mutation.isError ? <StateBlock title="Erro ao consultar IA" description={mutation.error.message} /> : null}
      {mutation.data ? (
        <section className="panel">
          <h2>{mutation.data.temperature} - {mutation.data.score}</h2>
          <p>{mutation.data.summary}</p>
          <p>{mutation.data.suggestedNextAction}</p>
          <p>{mutation.data.suggestedMessage}</p>
        </section>
      ) : null}
    </AppShell>
  );
}

