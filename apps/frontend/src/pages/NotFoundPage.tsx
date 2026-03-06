import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <div className="page">
      <h1>404</h1>
      <p>Esta ruta no existe.</p>
      <Link className="button button--ghost" to="/">Volver</Link>
    </div>
  );
}
