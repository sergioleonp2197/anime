import { Link, useParams } from "react-router-dom";

import { useAnimeDetails } from "../hooks/useAnimeDetails";

export function AnimePage() {
  const params = useParams();
  const animeId = Number(params.id || 0);
  const animeQuery = useAnimeDetails(animeId);

  if (animeQuery.isLoading) {
    return <p className="page">Cargando anime...</p>;
  }

  if (animeQuery.isError || !animeQuery.data) {
    return (
      <div className="page">
        <p>No encontramos ese anime.</p>
        <Link className="button button--ghost" to="/">Volver al inicio</Link>
      </div>
    );
  }

  const anime = animeQuery.data.data;

  return (
    <article className="page anime-detail">
      <Link className="button button--ghost" to="/">Volver</Link>
      <div className="anime-detail__main">
        <img src={anime.image} alt={anime.title} loading="eager" decoding="async" />
        <div>
          <p className="badge">Anime detail</p>
          <h1>{anime.title}</h1>
          <p>{anime.synopsis}</p>
          <p><strong>Puntuacion:</strong> {anime.score || "N/A"}</p>
          <p><strong>Episodios:</strong> {anime.episodes || "N/A"}</p>
          <p><strong>Generos:</strong> {anime.genres.join(", ")}</p>
          <div className="anime-detail__actions">
            <a className="button button--primary" href={anime.affiliateUrl} target="_blank" rel="noopener noreferrer sponsored">
              Ver en streaming
            </a>
            {anime.trailerUrl ? (
              <a className="button button--ghost" href={anime.trailerUrl} target="_blank" rel="noopener noreferrer">
                Ver trailer
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}