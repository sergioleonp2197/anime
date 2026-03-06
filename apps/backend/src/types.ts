export interface AnimeItem {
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
}

export interface NewsletterLead {
  email: string;
  source: string;
  acceptedTerms: boolean;
  createdAt: string;
}
