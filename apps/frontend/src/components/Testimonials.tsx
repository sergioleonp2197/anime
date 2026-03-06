const testimonials = [
  {
    quote: "Pasamos de solo reseñas a una maquina de leads para sponsors anime.",
    author: "Marina Ruiz",
    role: "Growth Lead, OtakuPulse"
  },
  {
    quote: "La combinacion catalogo + newsletter subio nuestras comisiones mes a mes.",
    author: "Jairo Vega",
    role: "Founder, MangaWire"
  },
  {
    quote: "El layout comercial acelero acuerdos de publicidad directa con marcas geek.",
    author: "Nora Ibarra",
    role: "CMO, NeoAnime Hub"
  }
];

export function Testimonials() {
  return (
    <section className="testimonials" id="prueba-social">
      <div className="section-title section-title--stacked">
        <h2>Prueba social orientada a negocio</h2>
        <p>El diseno comercial ayuda a cerrar sponsors y elevar conversion.</p>
      </div>

      <div className="testimonials__grid">
        {testimonials.map((item) => (
          <article key={item.author}>
            <p>{item.quote}</p>
            <footer>
              <strong>{item.author}</strong>
              <span>{item.role}</span>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}