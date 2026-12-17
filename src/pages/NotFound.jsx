import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="empty-state">
      <span className="empty-state-icon" aria-hidden="true">404</span>
      <h1>Page introuvable</h1>
      <p>
        L&apos;article ou la page que vous recherchez n&apos;existe pas ou a été
        déplacé.
      </p>
      <Link to="/" className="btn btn-primary">
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
