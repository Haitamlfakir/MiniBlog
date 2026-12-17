import { useState } from "react";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";
import PostCard from "../components/PostCard";

export default function PostsList() {
  const [search, setSearch] = useState("");
  const { data: posts, loading, error } = useFetch(API_URL + "/posts");

  if (loading) {
    return (
      <div className="loading-state">
        <div className="spinner" aria-hidden="true" />
        <span>Chargement des articles…</span>
      </div>
    );
  }

  if (error) {
    return <p className="erreur">{error}</p>;
  }

  const filtered = posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <header className="page-header">
        <h1 className="page-title">Articles</h1>
        <p className="page-subtitle">
          Explorez l&apos;ensemble des publications, filtrez par titre et
          ajoutez vos lectures à vos favoris.
        </p>
      </header>

      <div className="search-toolbar">
        <div className="search-input-wrap">
          <span className="search-icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </span>
          <input
            type="search"
            className="search-input"
            placeholder="Rechercher un article par titre..."
            aria-label="Rechercher un article"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <span className="results-pill">
          {filtered.length} article{filtered.length > 1 ? "s" : ""} trouvé
          {filtered.length > 1 ? "s" : ""}
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <span className="empty-state-icon" aria-hidden="true">🔍</span>
          <h2>Aucun article trouvé</h2>
          <p>
            Aucun titre ne correspond à « {search} ». Essayez un autre mot-clé ou
            réinitialisez votre recherche.
          </p>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setSearch("")}
          >
            Réinitialiser la recherche
          </button>
        </div>
      ) : (
        <div className="posts-grid">
          {filtered.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
