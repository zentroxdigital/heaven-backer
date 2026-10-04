import type { ApiResponse } from "@/lib/types";

function getApiUrl() {
  if (typeof window !== "undefined") return "/api";
  const base =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null) ||
    "http://localhost:3000";
  return `${base}/api`;
}

export class ApiClientError extends Error {
  public readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

interface RequestOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
  /** Kept for compatibility with existing callers; cookie auth is sent on every request. */
  auth?: boolean;
}

async function request<T>(path: string, options: RequestOptions = {}): Promise<ApiResponse<T>> {
  const { body, auth, headers, ...rest } = options;
  void auth;

  const response = await fetch(`${getApiUrl()}${path}`, {
    cache: "no-store",
    ...rest,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const json = (await response.json().catch(() => null)) as ApiResponse<T> | null;
  if (!response.ok || !json) {
    throw new ApiClientError(response.status, json?.message ?? "Something went wrong. Please try again.");
  }

  return json;
}

async function apiFetch<T>(path: string, options: RequestOptions = {}): Promise<T> {
  return (await request<T>(path, options)).data;
}

export const api = {
  get: <T>(path: string, options?: RequestOptions) => apiFetch<T>(path, { ...options, method: "GET" }),
  post: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    apiFetch<T>(path, { ...options, method: "POST", body }),
  patch: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    apiFetch<T>(path, { ...options, method: "PATCH", body }),
  delete: <T>(path: string, options?: RequestOptions) => apiFetch<T>(path, { ...options, method: "DELETE" }),
};

export async function apiFetchPaginated<T>(
  path: string,
  options: RequestOptions = {}
): Promise<{ data: T; pagination: ApiResponse<T>["pagination"] }> {
  const json = await request<T>(path, options);
  return { data: json.data, pagination: json.pagination };
}
