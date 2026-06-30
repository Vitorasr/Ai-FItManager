import { useEffect, useState } from "react";
import { DashboardPage } from "./pages/DashboardPage";
import { KanbanPage } from "./pages/KanbanPage";
import { LeadDetailPage } from "./pages/LeadDetailPage";
import { LeadsPage } from "./pages/LeadsPage";
import { LoginPage } from "./pages/LoginPage";
import { PublicLeadPage } from "./pages/PublicLeadPage";
import { parseRoute } from "./router";

export function App() {
  const [route, setRoute] = useState(() => parseRoute());

  useEffect(() => {
    const handleRouteChange = () => setRoute(parseRoute());
    window.addEventListener("popstate", handleRouteChange);
    return () => window.removeEventListener("popstate", handleRouteChange);
  }, []);

  if (route.name === "publicForm") return <PublicLeadPage academySlug={route.academySlug} />;
  if (route.name === "login") return <LoginPage />;
  if (route.name === "dashboard") return <DashboardPage />;
  if (route.name === "leads") return <LeadsPage />;
  if (route.name === "leadDetail") return <LeadDetailPage id={route.id} />;
  if (route.name === "kanban") return <KanbanPage />;

  return <LoginPage />;
}
