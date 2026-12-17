import { Link, NavLink } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

export default function Navbar() {
  const { favorites } = useFavorites();

  function style({ isActive }) {
    return isActive ? "lien actif" : "lien";
  }

  return (
    <header className="navbar-wrapper">
      <nav className="navbar" aria-label="Navigation principale">
        <Link to="/" className="brand">
          <span className="brand-mark" aria-hidden="true">M</span>
          <span>MiniBlog</span>
        </Link>

        <div className="nav-links">
          <NavLink to="/" end className={style}>
            Accueil
          </NavLink>
          <NavLink to="/articles" className={style}>
            Articles
          </NavLink>
          <NavLink to="/auteurs" className={style}>
            Auteurs
          </NavLink>
          <NavLink to="/nouveau" className={style}>
            Nouvel article
          </NavLink>
          <NavLink to="/favoris" className={style}>
            Favoris
            <span className="nav-badge">{favorites.length}</span>
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
