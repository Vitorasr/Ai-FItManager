const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000/api";

export type ApiErrorPayload = {
  message?: string;
  error?: string;
};

function isApiErrorPayload(value: unknown): value is ApiErrorPayload {
  return typeof value === "object" && value !== null;
}

export async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers);

  if (options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${API_URL}${path}`, { ...options, headers });

  const payload = (await response.json().catch(() => null)) as ApiErrorPayload | T | null;

  if (!response.ok) {
    const message = isApiErrorPayload(payload) && payload.message ? payload.message : "Erro ao comunicar com a API";
    throw new Error(message);
  }

  return payload as T;
}
