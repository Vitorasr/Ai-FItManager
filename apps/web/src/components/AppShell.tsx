import { Bot, CreditCard, Dumbbell, LayoutDashboard, ListChecks, LogOut, PieChart, UserRound, WalletCards } from "lucide-react";
import type React from "react";

type AppShellProps = {
  children: React.ReactNode;
};

const navItems = [
  { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { path: "/leads", label: "Leads", icon: ListChecks },
  { path: "/students", label: "Alunos", icon: UserRound },
  { path: "/plans", label: "Planos", icon: WalletCards },
  { path: "/payments", label: "Pagamentos", icon: CreditCard },
  { path: "/metrics", label: "Metricas", icon: PieChart },
  { path: "/ai", label: "AI", icon: Bot }
];

function navigate(path: string) {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

export function AppShell({ children }: AppShellProps) {
  const currentPath = window.location.pathname;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <Dumbbell size={22} />
          <span>Jiu-Jitsu CRM</span>
        </div>
        <nav>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                className={currentPath.startsWith(item.path) ? "active" : ""}
                key={item.path}
                type="button"
                onClick={() => navigate(item.path)}
              >
                <Icon size={17} /> {item.label}
              </button>
            );
          })}
        </nav>
        <button className="logout-button" type="button" onClick={() => navigate("/login")}>
          <LogOut size={17} /> Sair
        </button>
      </aside>
      <section className="shell-content">{children}</section>
    </div>
  );
}
