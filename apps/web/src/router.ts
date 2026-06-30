export type Route =
  | { name: "publicForm"; academySlug: string }
  | { name: "login" }
  | { name: "dashboard" }
  | { name: "leads" }
  | { name: "leadDetail"; id: string }
  | { name: "kanban" }
  | { name: "notFound" };

export function parseRoute(pathname = window.location.pathname): Route {
  const parts = pathname.split("/").filter(Boolean);

  if (parts[0] === "formulario" && parts[1]) return { name: "publicForm", academySlug: parts[1] };
  if (pathname === "/" || pathname === "/login") return { name: "login" };
  if (pathname === "/dashboard") return { name: "dashboard" };
  if (pathname === "/leads") return { name: "leads" };
  if (parts[0] === "leads" && parts[1]) return { name: "leadDetail", id: parts[1] };
  if (pathname === "/kanban") return { name: "kanban" };

  return { name: "notFound" };
}

export function navigate(path: string) {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}
