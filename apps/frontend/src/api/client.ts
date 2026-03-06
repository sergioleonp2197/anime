import type { ApiListResponse, ApiSingleResponse, AnimeItem } from "../types";

const API_BASE = import.meta.env.VITE_API_URL || "/api";

async function request<TData>(path: string, init?: RequestInit): Promise<TData> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json"
    },
    ...init
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(body || "Request failed");
  }

  return (await response.json()) as TData;
}

export function getTrendingAnime(limit = 12) {
  return request<ApiListResponse<AnimeItem>>(`/anime/trending?limit=${limit}`);
}

export function getAnimeById(id: number) {
  return request<ApiSingleResponse<AnimeItem>>(`/anime/${id}`);
}

export function subscribeNewsletter(payload: { email: string; source: string; acceptedTerms: boolean }) {
  return request<{ created: boolean; message: string }>("/newsletter/subscribe", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function getSubscriberMetrics() {
  return request<ApiSingleResponse<{ subscribers: number }>>("/newsletter/metrics");
}
