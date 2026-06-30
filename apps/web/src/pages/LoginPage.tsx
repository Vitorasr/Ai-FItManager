import { Dumbbell } from "lucide-react";

function navigate(path: string) {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

export function LoginPage() {
  return (
    <main className="login-page">
      <section className="login-panel">
        <div className="brand large">
          <Dumbbell size={26} />
          <span>Jiu-Jitsu CRM</span>
        </div>
        <h1>Acesso administrativo</h1>
        <p>Login demonstrativo para o piloto local. A autenticacao real entra antes de producao.</p>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            navigate("/dashboard");
          }}
        >
          <label>
            Email
            <input defaultValue="admin@academia.local" type="email" />
          </label>
          <label>
            Senha
            <input defaultValue="dev-only-change-me" type="password" />
          </label>
          <button type="submit">Entrar</button>
        </form>
      </section>
    </main>
  );
}
