import { useEffect, useState } from "react";
import { AiAssistantPage } from "./pages/AiAssistantPage";
import { DashboardPage } from "./pages/DashboardPage";
import { LeadsPage } from "./pages/LeadsPage";
import { LoginPage } from "./pages/LoginPage";
import { MetricsPage } from "./pages/MetricsPage";
import { PaymentsPage } from "./pages/PaymentsPage";
import { PlansPage } from "./pages/PlansPage";
import { StudentsPage } from "./pages/StudentsPage";

export function App() {
  const [path, setPath] = useState(() => window.location.pathname);

  useEffect(() => {
    const handleRouteChange = () => setPath(window.location.pathname);
    window.addEventListener("popstate", handleRouteChange);
    return () => window.removeEventListener("popstate", handleRouteChange);
  }, []);

  if (path === "/login") return <LoginPage />;
  if (path === "/leads") return <LeadsPage />;
  if (path === "/students") return <StudentsPage />;
  if (path === "/plans") return <PlansPage />;
  if (path === "/payments") return <PaymentsPage />;
  if (path === "/metrics") return <MetricsPage />;
  if (path === "/ai") return <AiAssistantPage />;
  if (path === "/" || path === "/dashboard") return <DashboardPage />;

  return <LoginPage />;
}
