import { sampleAnime } from "../data/sampleAnime.js";
import { env } from "../config/env.js";
import { MemoryCache } from "./memoryCache.js";
import type { AnimeItem } from "../types.js";

type JikanAnime = {
  mal_id: number;
  title: string;
  synopsis?: string;
  images?: {
    jpg?: {
      large_image_url?: string;
      image_url?: string;
    };
  };
  score?: number;
  episodes?: number;
  year?: number;
  genres?: Array<{ name: string }>;
  trailer?: { url?: string };
};

type JikanResponse<TData> = {
  data: TData;
};

const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80";

const cache = new MemoryCache(env.CACHE_TTL_SECONDS * 1_000);

function createAffiliateUrl(title: string): string {
  const query = encodeURIComponent(title);
  return `https://www.crunchyroll.com/search?q=${query}&utm_source=animehub&utm_medium=affiliate&utm_campaign=catalog`;
}

function toAnimeItem(item: JikanAnime): AnimeItem {
  return {
    id: item.mal_id,
    title: item.title,
    synopsis: item.synopsis?.trim() || "Sinopsis no disponible todavía.",
    image: item.images?.jpg?.large_image_url || item.images?.jpg?.image_url || DEFAULT_IMAGE,
    score: Number(item.score?.toFixed(1) || 0),
    episodes: item.episodes || 0,
    year: item.year || new Date().getFullYear(),
    genres: item.genres?.map((genre) => genre.name) || ["Anime"],
    affiliateUrl: createAffiliateUrl(item.title),
    trailerUrl: item.trailer?.url
  };
}

async function jikanGet<TData>(path: string): Promise<TData> {
  const url = `${env.JIKAN_BASE_URL}${path}`;
  const response = await fetch(url, {
    headers: {
      accept: "application/json"
    }
  });

  if (!response.ok) {
    throw new Error(`Jikan request failed with status ${response.status}`);
  }

  const payload = (await response.json()) as JikanResponse<TData>;
  return payload.data;
}

export async function getTrendingAnime(limit = 12): Promise<AnimeItem[]> {
  const cacheKey = `trending:${limit}`;
  const fromCache = cache.get<AnimeItem[]>(cacheKey);

  if (fromCache) {
    return fromCache;
  }

  try {
    const rawAnime = await jikanGet<JikanAnime[]>(`/top/anime?filter=bypopularity&sfw=true&limit=${limit}`);
    const trending = rawAnime.map(toAnimeItem);
    cache.set(cacheKey, trending);
    return trending;
  } catch {
    const fallback = sampleAnime.slice(0, limit);
    cache.set(cacheKey, fallback);
    return fallback;
  }
}

export async function getAnimeById(id: number): Promise<AnimeItem | null> {
  const cacheKey = `anime:${id}`;
  const fromCache = cache.get<AnimeItem>(cacheKey);

  if (fromCache) {
    return fromCache;
  }

  try {
    const rawAnime = await jikanGet<JikanAnime>(`/anime/${id}/full`);
    const anime = toAnimeItem(rawAnime);
    cache.set(cacheKey, anime);
    return anime;
  } catch {
    const fallback = sampleAnime.find((item) => item.id === id) || null;
    if (fallback) {
      cache.set(cacheKey, fallback);
    }
    return fallback;
  }
}
