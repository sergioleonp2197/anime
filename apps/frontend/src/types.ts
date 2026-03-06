export type AnimeItem = {
  id: number;
  title: string;
  synopsis: string;
  image: string;
  score: number;
  episodes: number;
  year: number;
  genres: string[];
  affiliateUrl: string;
  trailerUrl?: string;
};

export type ApiListResponse<TData> = {
  data: TData[];
  source?: string;
};

export type ApiSingleResponse<TData> = {
  data: TData;
};
