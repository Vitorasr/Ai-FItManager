import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { CheckCircle2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { PublicLeadSchema, type LeadSource, type PublicLeadInput } from "@jjmvp/shared";
import { leadsApi } from "../services/leadsApi";
import { sourceLabels } from "../constants";

type PublicLeadPageProps = {
  academySlug: string;
};

type PublicLeadFormValues = z.input<typeof PublicLeadSchema>;

const sources = Object.entries(sourceLabels) as Array<[LeadSource, string]>;

export function PublicLeadPage({ academySlug }: PublicLeadPageProps) {
  const form = useForm<PublicLeadFormValues, unknown, PublicLeadInput>({
    resolver: zodResolver(PublicLeadSchema),
    defaultValues: {
      academySlug,
      name: "",
      phone: "",
      source: "OUTRO",
      mainGoal: "",
      interestReason: "",
      previousExperience: "",
      physicalLimitation: "",
      availability: "",
      expectation: "",
      questions: "",
      notes: ""
    }
  });

  const mutation = useMutation({
    mutationFn: leadsApi.createPublicLead,
    onSuccess: () => form.reset({ ...form.getValues(), name: "", phone: "", age: undefined, mainGoal: "" })
  });

  const errors = form.formState.errors;

  return (
    <main className="public-page">
      <section className="public-hero">
        <div>
          <p className="eyebrow">Aula experimental de jiu-jitsu</p>
          <h1>Prepare sua primeira aula antes de entrar no tatame.</h1>
          <p>
            Responda o formulario para a equipe entender seu objetivo, cuidados importantes e melhor horario para
            orientar ou agendar sua aula experimental.
          </p>
        </div>
      </section>

      <section className="form-section">
        {mutation.isSuccess ? (
          <div className="confirmation-panel">
            <CheckCircle2 size={34} />
            <h2>Formulario enviado</h2>
            <p>A equipe entrara em contato para orientar e combinar a aula experimental.</p>
          </div>
        ) : (
          <form className="lead-form" onSubmit={form.handleSubmit((values) => mutation.mutate({ ...values, academySlug }))}>
            <div className="form-grid">
              <label>
                Nome
                <input {...form.register("name")} />
                {errors.name ? <span>{errors.name.message}</span> : null}
              </label>
              <label>
                Idade
                <input type="number" {...form.register("age")} />
                {errors.age ? <span>{errors.age.message}</span> : null}
              </label>
              <label>
                Telefone
                <input {...form.register("phone")} />
                {errors.phone ? <span>{errors.phone.message}</span> : null}
              </label>
              <label>
                Como conheceu a academia
                <select {...form.register("source")}>
                  {sources.map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label>
              O que fez voce procurar o jiu-jitsu
              <textarea {...form.register("interestReason")} />
            </label>
            <label>
              Principal objetivo
              <textarea {...form.register("mainGoal")} />
              {errors.mainGoal ? <span>{errors.mainGoal.message}</span> : null}
            </label>
            <label>
              Experiencia anterior com luta
              <textarea {...form.register("previousExperience")} />
            </label>
            <label>
              Lesao, limitacao ou cuidado importante
              <textarea {...form.register("physicalLimitation")} />
            </label>
            <label>
              Dias e horarios disponiveis
              <textarea {...form.register("availability")} />
            </label>
            <label>
              O que espera encontrar na academia
              <textarea {...form.register("expectation")} />
            </label>
            <label>
              Duvidas antes da aula experimental
              <textarea {...form.register("questions")} />
            </label>

            {mutation.isError ? <p className="form-error">{mutation.error.message}</p> : null}
            <button disabled={mutation.isPending} type="submit">
              {mutation.isPending ? "Enviando..." : "Enviar formulario"}
            </button>
          </form>
        )}
      </section>
    </main>
  );
}
