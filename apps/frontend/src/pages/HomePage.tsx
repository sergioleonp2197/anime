import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { AnimeCard } from "../components/AnimeCard";
import { CatalogSkeleton } from "../components/CatalogSkeleton";
import { NewsletterForm } from "../components/NewsletterForm";
import { useTrendingAnime } from "../hooks/useTrendingAnime";
import type { AnimeItem } from "../types";

const MENU_ITEMS = ["Inicio", "Directorio Anime", "Emision", "Peliculas", "Noticias", "Comunidad"];
const DAY_LABELS = ["Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado", "Domingo"];

function getEpisodeNumber(anime: AnimeItem, index: number): number {
  const totalEpisodes = anime.episodes || 12;
  return Math.max(1, totalEpisodes - (index % 7));
}

export function HomePage() {
  const [searchValue, setSearchValue] = useState("");
  const [activeGenre, setActiveGenre] = useState("Todos");

  const trending = useTrendingAnime(24);
  const catalog = trending.data?.data ?? [];
  const featured = catalog[0];

  const genres = useMemo(() => {
    const values = new Set<string>();
    catalog.forEach((anime) => {
      anime.genres.forEach((genre) => values.add(genre));
    });
    return ["Todos", ...Array.from(values).slice(0, 8)];
  }, [catalog]);

  const filteredCatalog = useMemo(() => {
    const loweredSearch = searchValue.trim().toLowerCase();
    return catalog.filter((anime) => {
      const matchesSearch = loweredSearch.length === 0
        || anime.title.toLowerCase().includes(loweredSearch)
        || anime.synopsis.toLowerCase().includes(loweredSearch);
      const matchesGenre = activeGenre === "Todos" || anime.genres.includes(activeGenre);
      return matchesSearch && matchesGenre;
    });
  }, [activeGenre, catalog, searchValue]);

  const latestEpisodes = useMemo(() => {
    return catalog.slice(0, 16).map((anime, index) => ({
      anime,
      episode: getEpisodeNumber(anime, index),
      day: index < 7 ? "Hoy" : "Esta semana"
    }));
  }, [catalog]);

  const topWeek = useMemo(() => {
    return [...catalog].sort((left, right) => right.score - left.score).slice(0, 10);
  }, [catalog]);

  const weeklySchedule = useMemo(() => {
    return DAY_LABELS.map((day, index) => ({
      day,
      count: catalog.filter((_, animeIndex) => animeIndex % DAY_LABELS.length === index).length
    }));
  }, [catalog]);

  return (
    <main className="portal">
      <header className="flv-header">
        <div className="flv-header__top">
          <Link className="flv-header__brand" to="/">Anime Velocity</Link>
          <div className="flv-header__search">
            <input
              type="search"
              placeholder="Buscar anime..."
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
              aria-label="Buscar anime"
            />
          </div>
          <div className="flv-header__actions">
            <button className="button button--ghost" type="button">Login</button>
            <button className="button button--primary" type="button">Registrate</button>
          </div>
        </div>
        <nav className="flv-header__menu" aria-label="Navegacion principal">
          {MENU_ITEMS.map((item) => (
            <a href="#catalogo" key={item}>{item}</a>
          ))}
        </nav>
      </header>

      <div className="portal__layout">
        <section className="portal__main">
          {featured ? (
            <article className="featured">
              <img src={featured.image} alt={featured.title} loading="eager" decoding="async" />
              <div className="featured__overlay">
                <p className="featured__tag">Destacado de la semana</p>
                <h1>{featured.title}</h1>
                <p>{featured.synopsis}</p>
                <div className="featured__actions">
                  <Link to={`/anime/${featured.id}`} className="button button--primary">
                    Ver anime
                  </Link>
                  <a href={featured.affiliateUrl} className="button button--ghost" target="_blank" rel="noopener noreferrer sponsored">
                    Ir a streaming
                  </a>
                </div>
              </div>
            </article>
          ) : null}

          <section className="panel">
            <header className="panel__header">
              <h2>Animes en emision</h2>
              <a href="#catalogo">Ver todos</a>
            </header>
            <div className="on-air-list">
              {catalog.slice(0, 18).map((anime) => (
                <Link key={anime.id} to={`/anime/${anime.id}`} className="on-air-item">
                  {anime.title}
                </Link>
              ))}
            </div>
          </section>

          <section className="panel">
            <header className="panel__header">
              <h2>Ultimos episodios</h2>
              <span>Actualizado hoy</span>
            </header>
            <ul className="episode-list">
              {latestEpisodes.map((item) => (
                <li key={`${item.anime.id}-${item.episode}`}>
                  <Link to={`/anime/${item.anime.id}`}>{item.anime.title}</Link>
                  <span>{item.day}</span>
                  <strong>Episodio {item.episode}</strong>
                </li>
              ))}
            </ul>
          </section>

          <section className="panel" id="catalogo">
            <header className="panel__header panel__header--stack">
              <h2>Directorio anime</h2>
              <div className="genre-filter">
                {genres.map((genre) => (
                  <button
                    key={genre}
                    type="button"
                    className={activeGenre === genre ? "genre-chip genre-chip--active" : "genre-chip"}
                    onClick={() => setActiveGenre(genre)}
                  >
                    {genre}
                  </button>
                ))}
              </div>
            </header>

            {trending.isLoading ? <CatalogSkeleton count={6} /> : null}
            {trending.isError ? <p className="section-error">No se pudo cargar el directorio.</p> : null}
            {!trending.isLoading && !trending.isError && filteredCatalog.length === 0 ? (
              <p className="section-error">No hay resultados para esa busqueda o genero.</p>
            ) : null}

            <div className="anime-grid">
              {filteredCatalog.map((anime) => (
                <AnimeCard anime={anime} key={anime.id} />
              ))}
            </div>
          </section>

          <section className="panel newsletter-wrap" id="newsletter">
            <NewsletterForm />
          </section>
        </section>

        <aside className="portal__sidebar">
          <section className="panel sidebar-widget">
            <header className="panel__header">
              <h3>Top semanal</h3>
            </header>
            <ol className="ranking-list">
              {topWeek.map((anime, index) => (
                <li key={anime.id}>
                  <span>#{index + 1}</span>
                  <Link to={`/anime/${anime.id}`}>{anime.title}</Link>
                  <strong>{anime.score.toFixed(1)}</strong>
                </li>
              ))}
            </ol>
          </section>

          <section className="panel sidebar-widget">
            <header className="panel__header">
              <h3>Calendario de emision</h3>
            </header>
            <ul className="schedule-list">
              {weeklySchedule.map((slot) => (
                <li key={slot.day}>
                  <span>{slot.day}</span>
                  <strong>{slot.count} animes</strong>
                </li>
              ))}
            </ul>
          </section>

          <section className="panel sidebar-widget sidebar-widget--ad">
            <p>Slot Publicitario 300x250</p>
            <span>Espacio para sponsors anime, gaming y merch.</span>
          </section>
        </aside>
      </div>
    </main>
  );
}
