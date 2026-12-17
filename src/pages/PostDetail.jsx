import { useParams, useNavigate, Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";
import { useFavorites } from "../context/FavoritesContext";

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
    return <p>Chargement…</p>;
  }
  if (error) {
    return <p className="erreur">{error}</p>;
  }

  return (
    <div>
      <button onClick={() => navigate(-1)}>← Retour</button>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
      <Link to={"/auteurs/" + post.userId}>Voir l'auteur</Link>

      <h2>Commentaires</h2>
      {commentsLoading && <p>Chargement…</p>}
      {commentsError && <p className="erreur">{commentsError}</p>}
      {comments && comments.map((c) => (
        <div key={c.id} className="carte">
          <strong>{c.email}</strong>
          <p>{c.body}</p>
          <button onClick={() => toggleFavorite(post)}>
            {isFavorite(post.id) ? "★ Retirer des favoris" : "☆ Ajouter aux favoris"}
          </button>
          <br />
        </div>
      ))}
    </div>
  );
}