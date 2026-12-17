import { useParams, useNavigate, Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";

function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

export default function UserProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: user, loading, error } = useFetch(API_URL + "/users/" + id);
  const {
    data: posts,
    loading: postsLoading,
    error: postsError,
  } = useFetch(API_URL + "/users/" + id + "/posts");

  if (loading) {
    return (
      <div className="loading-state">
        <div className="spinner" aria-hidden="true" />
        <span>Chargement du profil…</span>
      </div>
    );
  }

  if (error) {
    return <p className="erreur">{error}</p>;
  }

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

      <section className="profile-banner">
        <span className="profile-avatar-lg" aria-hidden="true">
          {getInitials(user.name)}
        </span>

        <div className="profile-info">
          <h1>{user.name}</h1>
          <div className="profile-meta">
            <span>✉ {user.email}</span>
            <span>📍 {user.address.city}</span>
            {posts && (
              <span className="results-pill">
                {posts.length} article{posts.length > 1 ? "s" : ""}
              </span>
            )}
          </div>
        </div>
      </section>

      <section>
        <div className="section-header">
          <h2 className="section-title">Ses articles</h2>
        </div>

        {postsLoading && (
          <div className="loading-state">
            <div className="spinner" aria-hidden="true" />
            <span>Chargement des publications…</span>
          </div>
        )}

        {postsError && <p className="erreur">{postsError}</p>}

        {posts && (
          <ul className="profile-articles-list">
            {posts.map((post) => (
              <li key={post.id}>
                <Link
                  to={"/articles/" + post.id}
                  className="profile-article-item"
                >
                  <span className="profile-article-title">{post.title}</span>
                  <span className="read-more-link" aria-hidden="true">
                    Lire →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
