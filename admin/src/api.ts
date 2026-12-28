import type { FieldErrors } from "../../backend/shared";

export class ApiError extends Error {
  status: number;
  errors?: FieldErrors;
  constructor(message: string, status: number, errors?: FieldErrors) {
    super(message);
    this.status = status;
    this.errors = errors;
  }
}

// Every call to the backend goes through here: JSON in, JSON out, cookies sent automatically.
export async function api<T = unknown>(path: string, init: { method?: string; body?: unknown; form?: FormData } = {}): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`/api/admin${path}`, {
      method: init.method ?? "GET",
      credentials: "same-origin",
      headers: init.body !== undefined ? { "Content-Type": "application/json" } : undefined,
      body: init.form ?? (init.body !== undefined ? JSON.stringify(init.body) : undefined),
    });
  } catch {
    throw new ApiError("Could not reach the server. Check your internet connection and try again.", 0);
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401) window.dispatchEvent(new Event("admin:signed-out"));
    throw new ApiError(data.error || "Something went wrong. Please try again.", res.status, data.errors);
  }
  return data as T;
}
