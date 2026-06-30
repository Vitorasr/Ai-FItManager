import { Dumbbell, LayoutDashboard, ListChecks, LogOut, PanelsTopLeft } from "lucide-react";
import type React from "react";
import { navigate } from "../router";

type AppShellProps = {
  children: React.ReactNode;
};

const navItems = [
  { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { path: "/leads", label: "Leads", icon: ListChecks },
  { path: "/kanban", label: "Kanban", icon: PanelsTopLeft }
];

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
