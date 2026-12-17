import { Link } from "react-router-dom";
import PostCard from "../components/PostCard";
import { useFavorites } from "../context/FavoritesContext";

export default function Favorites() {
  const { favorites } = useFavorites();

  return (
    <div>
      <header className="page-header">
        <div className="page-header-row">
          <div>
            <h1 className="page-title">Mes favoris</h1>
            <p className="page-subtitle">
              Retrouvez ici les articles que vous avez mis de côté pour les
              lire ou les relire.
            </p>
          </div>
          <span className="results-pill">
            {favorites.length} article{favorites.length > 1 ? "s" : ""} sauvegardé
            {favorites.length > 1 ? "s" : ""}
          </span>
        </div>
      </header>

      {favorites.length === 0 ? (
        <div className="empty-state">
          <span className="empty-state-icon" aria-hidden="true">☆</span>
          <h2>Aucun favori pour le moment</h2>
          <p>
            Cliquez sur l&apos;étoile d&apos;un article pour l&apos;ajouter à
            votre liste de lecture personnelle.
          </p>
          <Link to="/articles" className="btn btn-primary">
            Parcourir les articles →
          </Link>
        </div>
      ) : (
        <div className="posts-grid">
          {favorites.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
