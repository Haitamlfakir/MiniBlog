import { useParams, useNavigate, Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";
import { useFavorites } from "../context/FavoritesContext";

function estimateReadTime(text = "") {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 40));
}

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: post, loading, error } = useFetch(API_URL + "/posts/" + id);
  const {
    data: comments,
    loading: commentsLoading,
    error: commentsError,
  } = useFetch(API_URL + "/posts/" + id + "/comments");
  const { isFavorite, toggleFavorite } = useFavorites();

  if (loading) {
    return (
      <div className="loading-state">
        <div className="spinner" aria-hidden="true" />
        <span>Chargement de l&apos;article…</span>
      </div>
    );
  }

  if (error) {
    return <p className="erreur">{error}</p>;
  }

  const favorite = isFavorite(post.id);
  const readTime = estimateReadTime(post.body);

  return (
    <div className="article-reader">
      <div className="article-topbar">
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => navigate(-1)}
        >
          ← Retour
        </button>
      </div>

      <article className="article-surface">
        <div className="article-meta-row">
          <span className="post-tag">Article #{post.id}</span>
          <span>•</span>
          <span>{readTime} min de lecture</span>
        </div>

        <h1 className="article-title">{post.title}</h1>

        <div className="article-actions-bar">
          <Link to={"/auteurs/" + post.userId} className="author-pill">
            <span className="avatar-sm" aria-hidden="true">
              A{post.userId}
            </span>
            <span>Voir l&apos;auteur</span>
          </Link>

          <button
            type="button"
            className={`btn btn-fav ${favorite ? "is-favorite" : ""}`}
            onClick={() => toggleFavorite(post)}
          >
            {favorite ? "★ Retirer des favoris" : "☆ Ajouter aux favoris"}
          </button>
        </div>

        <div className="article-body">
          <p>{post.body}</p>
        </div>
      </article>

      <section className="comments-section" aria-label="Commentaires">
        <h2 className="comments-heading">
          <span>Commentaires</span>
          {comments && <span className="results-pill">{comments.length}</span>}
        </h2>

        {commentsLoading && (
          <div className="loading-state">
            <div className="spinner" aria-hidden="true" />
            <span>Chargement des commentaires…</span>
          </div>
        )}

        {commentsError && <p className="erreur">{commentsError}</p>}

        {comments &&
          comments.map((c) => (
            <div key={c.id} className="carte comment-card">
              <div className="comment-header">
                <span className="comment-avatar" aria-hidden="true">
                  {c.email.charAt(0)}
                </span>
                <div>
                  <div className="comment-author">{c.email}</div>
                  {c.name && <div className="comment-name">{c.name}</div>}
                </div>
              </div>
              <p className="comment-body">{c.body}</p>
            </div>
          ))}
      </section>
    </div>
  );
}
