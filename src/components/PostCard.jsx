import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

function estimateReadTime(text = "") {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 40));
}

export default function PostCard({ post }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(post.id);
  const readTime = estimateReadTime(post.body);

  return (
    <article className="carte post-card">
      <div>
        <div className="post-card-meta">
          <span className="post-tag">Article #{post.id}</span>
          <span>{readTime} min de lecture</span>
        </div>

        <h3 className="post-card-title">
          <Link to={`/articles/${post.id}`}>{post.title}</Link>
        </h3>

        <p className="post-card-excerpt">
          {post.body.substring(0, 115)}…
        </p>
      </div>

      <div className="post-card-footer">
        <Link to={`/articles/${post.id}`} className="read-more-link">
          Lire la suite <span aria-hidden="true">→</span>
        </Link>

        <button
          type="button"
          className={`fav-icon-btn ${favorite ? "is-favorite" : ""}`}
          onClick={() => toggleFavorite(post)}
          aria-label={favorite ? "Retirer des favoris" : "Ajouter aux favoris"}
          title={favorite ? "Retirer des favoris" : "Ajouter aux favoris"}
        >
          {favorite ? "★" : "☆"}
        </button>
      </div>
    </article>
  );
}
