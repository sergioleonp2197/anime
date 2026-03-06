import { useQuery } from "@tanstack/react-query";

import { getAnimeById } from "../api/client";

export function useAnimeDetails(id: number) {
  return useQuery({
    queryKey: ["anime", id],
    queryFn: () => getAnimeById(id),
    enabled: Number.isFinite(id),
    staleTime: 1000 * 60 * 5
  });
}
