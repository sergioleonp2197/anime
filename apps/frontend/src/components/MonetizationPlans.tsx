const plans = [
  {
    name: "Starter",
    price: "$0",
    description: "Ideal para arrancar contenido y captar primeros leads.",
    features: [
      "Catalogo trending",
      "1 slot publicitario",
      "Captura de newsletter"
    ],
    highlighted: false
  },
  {
    name: "Scale",
    price: "$79/mo",
    description: "Para equipos que buscan crecimiento estable y acuerdos de marca.",
    features: [
      "Embudo comercial completo",
      "Slots patrocinados dinamicos",
      "Panel de conversion por campaña"
    ],
    highlighted: true
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Para publishers y media groups con alto volumen de trafico.",
    features: [
      "Data room para sponsors",
      "Segmentacion avanzada",
      "Soporte de integraciones"
    ],
    highlighted: false
  }
];

export function MonetizationPlans() {
  return (
    <section className="plans" id="planes">
      <div className="section-title section-title--stacked">
        <h2>Paquetes comerciales listos para vender</h2>
        <p>Estructura de oferta inspirada en landing pages de alto cierre.</p>
      </div>

      <div className="plans__grid">
        {plans.map((plan) => (
          <article key={plan.name} className={plan.highlighted ? "plan plan--highlight" : "plan"}>
            <p className="plan__name">{plan.name}</p>
            <p className="plan__price">{plan.price}</p>
            <p className="plan__description">{plan.description}</p>
            <ul>
              {plan.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <a className={plan.highlighted ? "button button--primary" : "button button--ghost"} href="#newsletter">
              {plan.highlighted ? "Elegir plan Scale" : "Solicitar detalle"}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}