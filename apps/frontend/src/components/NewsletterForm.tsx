import { FormEvent, useState } from "react";
import { useMutation } from "@tanstack/react-query";

import { subscribeNewsletter } from "../api/client";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const mutation = useMutation({
    mutationFn: subscribeNewsletter
  });

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    mutation.mutate(
      {
        email,
        source: "hero-cta",
        acceptedTerms
      },
      {
        onSuccess: () => {
          setEmail("");
          setAcceptedTerms(false);
        }
      }
    );
  };

  return (
    <form className="newsletter" onSubmit={onSubmit}>
      <p className="badge">Growth newsletter</p>
      <h3>Convierte visitas anime en una base de datos comercial</h3>
      <p>Recibe ideas de afiliacion, tendencias y secuencias de email para monetizar con constancia.</p>

      <div className="newsletter__fields">
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="tu@email.com"
          inputMode="email"
          autoComplete="email"
          aria-label="Correo para newsletter"
          required
        />
        <button className="button button--primary" type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? "Enviando..." : "Unirme"}
        </button>
      </div>

      <label className="newsletter__terms">
        <input
          type="checkbox"
          checked={acceptedTerms}
          onChange={(event) => setAcceptedTerms(event.target.checked)}
          required
        />
        Acepto comunicaciones comerciales y estrategias de monetizacion.
      </label>

      <p className="newsletter__footnote">Sin spam. Baja en un clic cuando quieras.</p>

      {mutation.isError ? <p className="status status--error">No se pudo registrar. Revisa email y terminos.</p> : null}
      {mutation.isSuccess ? <p className="status status--ok">{mutation.data.message}</p> : null}
    </form>
  );
}