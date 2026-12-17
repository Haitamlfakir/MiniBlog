import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";
import PostCard from "../components/PostCard";

export default function Home() {
  const { data: featuredPosts, loading, error } = useFetch(
    API_URL + "/posts?_limit=3"
  );

  return (
    <div>
      <section className="hero">
        <span className="hero-eyebrow">Journal &amp; Communauté</span>
        <h1 className="hero-title">
          Des idées claires, des récits choisis, un espace pour lire.
        </h1>
        <p className="hero-subtitle">
          Bienvenue sur MiniBlog Explorer. Parcourez les derniers billets,
          découvrez les auteurs de la communauté et enregistrez vos lectures
          favorites pour y revenir à tout moment.
        </p>
        <div className="hero-actions">
          <Link to="/articles" className="btn btn-primary">
            Explorer les articles →
          </Link>
          <Link to="/auteurs" className="btn btn-secondary">
            Découvrir les auteurs
          </Link>
          <Link to="/nouveau" className="btn btn-ghost">
            Écrire un article
          </Link>
        </div>
      </section>

      <section className="feature-grid" aria-label="Fonctionnalités du blog">
        <Link to="/articles" className="feature-card">
          <span className="feature-icon" aria-hidden="true">✦</span>
          <h3>Catalogue d&apos;articles</h3>
          <p>
            Recherchez instantanément parmi les publications et lisez dans une
            mise en page confortable.
          </p>
        </Link>
        <Link to="/auteurs" className="feature-card">
          <span className="feature-icon" aria-hidden="true">✎</span>
          <h3>Profils d&apos;auteurs</h3>
          <p>
            Consultez les fiches des rédacteurs et explorez l&apos;ensemble de
            leurs billets publiés.
          </p>
        </Link>
        <Link to="/favoris" className="feature-card">
          <span className="feature-icon" aria-hidden="true">★</span>
          <h3>Lectures sauvegardées</h3>
          <p>
            Ajoutez vos articles préférés en un clic pour constituer votre liste
            de lecture personnelle.
          </p>
        </Link>
      </section>

      <section>
        <div className="section-header">
          <h2 className="section-title">À la une</h2>
          <Link to="/articles" className="section-link">
            Voir tous les articles →
          </Link>
        </div>

        {loading && (
          <div className="loading-state">
            <div className="spinner" aria-hidden="true" />
            <span>Chargement des articles à la une…</span>
          </div>
        )}

        {error && <p className="erreur">{error}</p>}

        {featuredPosts && (
          <div className="posts-grid">
            {featuredPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
