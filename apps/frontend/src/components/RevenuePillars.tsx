const pillars = [
  {
    title: "Afiliacion Streaming",
    description: "Links UTM para transformar trafico organico en comisiones medibles.",
    metric: "+18-35% CTR"
  },
  {
    title: "Publicidad Directa",
    description: "Slots premium para anunciantes anime/manga con inventario segmentado.",
    metric: "CPM premium"
  },
  {
    title: "Comunidad Premium",
    description: "Newsletter y membresia con watchlists, drops y contenido exclusivo.",
    metric: "LTV creciente"
  }
];

export function RevenuePillars() {
  return (
    <section className="pillars" id="beneficios">
      <div className="section-title section-title--stacked">
        <h2>Stack de monetizacion 2026</h2>
        <p>Arquitectura pensada para escalar ingresos desde el primer mes.</p>
      </div>

      <div className="pillars__grid">
        {pillars.map((pillar) => (
          <article key={pillar.title}>
            <p className="pillars__metric">{pillar.metric}</p>
            <h3>{pillar.title}</h3>
            <p>{pillar.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}