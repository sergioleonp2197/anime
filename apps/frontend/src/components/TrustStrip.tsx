const trustItems = [
  "Niche Ad Partners",
  "Streaming Affiliates",
  "Creator Commerce",
  "Email Growth Ops",
  "Seasonal Sponsors"
];

export function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="Trusted commercial channels">
      <p>Canales listos para monetizar:</p>
      <ul>
        {trustItems.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}