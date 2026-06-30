import { useQuery } from "@tanstack/react-query";
import { AppShell } from "../components/AppShell";
import { PageHeader } from "../components/PageHeader";
import { StateBlock } from "../components/StateBlock";
import { studentsApi } from "../services/studentsApi";

export function StudentsPage() {
  const students = useQuery({ queryKey: ["students"], queryFn: studentsApi.list });

  return (
    <AppShell>
      <PageHeader eyebrow="Operacao" title="Alunos" />
      {students.isLoading ? <StateBlock title="Carregando alunos..." /> : null}
      {students.isError ? <StateBlock title="Erro ao carregar alunos" description={students.error.message} /> : null}
      {students.data?.length === 0 ? <StateBlock title="Nenhum aluno cadastrado" /> : null}
      {students.data && students.data.length > 0 ? (
        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>Nome</th>
                <th>Telefone</th>
                <th>Email</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {students.data.map((student) => (
                <tr key={String(student.id)}>
                  <td>{student.name}</td>
                  <td>{student.phone}</td>
                  <td>{student.email ?? "-"}</td>
                  <td>{student.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </AppShell>
  );
}

