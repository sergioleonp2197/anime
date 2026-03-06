import { useQuery } from "@tanstack/react-query";

import { getTrendingAnime } from "../api/client";

export function useTrendingAnime(limit = 12) {
  return useQuery({
    queryKey: ["trending", limit],
    queryFn: () => getTrendingAnime(limit),
    staleTime: 1000 * 60 * 5
  });
}
