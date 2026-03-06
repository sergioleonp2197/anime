type CatalogSkeletonProps = {
  count?: number;
};

export function CatalogSkeleton({ count = 6 }: CatalogSkeletonProps) {
  return (
    <div className="anime-grid" aria-hidden="true">
      {Array.from({ length: count }).map((_, index) => (
        <article className="anime-card anime-card--skeleton" key={index}>
          <div className="anime-card__skeleton-media" />
          <div className="anime-card__content">
            <div className="anime-card__skeleton-line anime-card__skeleton-line--short" />
            <div className="anime-card__skeleton-line anime-card__skeleton-line--title" />
            <div className="anime-card__skeleton-line" />
            <div className="anime-card__skeleton-line" />
            <div className="anime-card__skeleton-actions" />
          </div>
        </article>
      ))}
    </div>
  );
}