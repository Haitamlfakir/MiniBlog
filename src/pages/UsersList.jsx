import { Link } from "react-router-dom";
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

export default function UsersList() {
  const { data: users, loading, error } = useFetch(API_URL + "/users");

  if (loading) {
    return (
      <div className="loading-state">
        <div className="spinner" aria-hidden="true" />
        <span>Chargement des auteurs…</span>
      </div>
    );
  }

  if (error) {
    return <p className="erreur">{error}</p>;
  }

  return (
    <div>
      <header className="page-header">
        <h1 className="page-title">Auteurs</h1>
        <p className="page-subtitle">
          Découvrez les plumes de MiniBlog Explorer et accédez à leurs
          publications.
        </p>
      </header>

      <div className="authors-grid">
        {users.map((user) => (
          <article key={user.id} className="carte author-card">
            <div className="author-card-top">
              <span className="author-avatar" aria-hidden="true">
                {getInitials(user.name)}
              </span>
              <div>
                <h3>
                  <Link to={"/auteurs/" + user.id}>{user.name}</Link>
                </h3>
                {user.username && (
                  <span className="author-handle">@{user.username}</span>
                )}
              </div>
            </div>

            <div className="author-details">
              <span>✉ {user.email}</span>
              <span>📍 {user.address.city}</span>
            </div>

            <div className="post-card-footer">
              <Link to={"/auteurs/" + user.id} className="read-more-link">
                Voir le profil <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
