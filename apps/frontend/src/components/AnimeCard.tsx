import { Link } from "react-router-dom";

import type { AnimeItem } from "../types";

type AnimeCardProps = {
  anime: AnimeItem;
};

const MAX_SYNOPSIS_CHARS = 160;

function clipText(text: string): string {
  if (text.length <= MAX_SYNOPSIS_CHARS) {
    return text;
  }

  return `${text.slice(0, MAX_SYNOPSIS_CHARS).trimEnd()}...`;
}

export function AnimeCard({ anime }: AnimeCardProps) {
  return (
    <article className="anime-card">
      <div className="anime-card__media">
        <img src={anime.image} alt={anime.title} loading="lazy" decoding="async" />
        <span className="anime-card__genre">{anime.genres[0] || "Anime"}</span>
      </div>

      <div className="anime-card__content">
        <p className="anime-card__meta">{anime.year} | {anime.episodes || "?"} eps | score {anime.score || "N/A"}</p>
        <h3>{anime.title}</h3>
        <p className="anime-card__synopsis">{clipText(anime.synopsis)}</p>
        <div className="anime-card__actions">
          <Link to={`/anime/${anime.id}`} className="button button--ghost">Ver detalle</Link>
          <a
            href={anime.affiliateUrl}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="button button--primary"
          >
            Ver en streaming
          </a>
        </div>
      </div>
    </article>
  );
}
