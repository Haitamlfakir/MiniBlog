import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../api";

export default function NewPost() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");
  const [statusType, setStatusType] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    if (title.trim() === "" || body.trim() === "") {
      setStatusType("error");
      setMessage("Tous les champs sont obligatoires.");
      return;
    }

    setSending(true);
    setMessage("");
    setStatusType("");

    try {
      const res = await fetch(API_URL + "/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title, body: body, userId: 1 }),
      });

      if (!res.ok) {
        throw new Error("Erreur: " + res.status);
      }

      const created = await res.json();
      setStatusType("success");
      setMessage("Article créé avec l'id " + created.id + " (simulation).");
      setTimeout(() => navigate("/articles"), 1500);
    } catch {
      setStatusType("error");
      setMessage("Échec de l'envoi, réessayez.");
      setSending(false);
    }
  }

  const wordCount = body.trim().split(/\s+/).filter(Boolean).length;

  return (
    <div className="composer-wrapper">
      <header className="page-header">
        <h1 className="page-title">Nouvel article</h1>
        <p className="page-subtitle">
          Rédigez votre billet avec un titre accrocheur et partagez vos idées
          avec les lecteurs.
        </p>
      </header>

      <div className="composer-card">
        <form onSubmit={handleSubmit} className="composer-form">
          <div className="form-group">
            <label htmlFor="post-title" className="form-label">
              Titre de l&apos;article
            </label>
            <input
              id="post-title"
              type="text"
              className="form-input form-input-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex. : Pourquoi j'aime écrire sur le web…"
            />
          </div>

          <div className="form-group">
            <label htmlFor="post-body" className="form-label">
              Contenu
            </label>
            <textarea
              id="post-body"
              className="form-textarea"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Rédigez le corps de votre article ici…"
            />
          </div>

          <div className="form-footer">
            <span className="form-hint">
              {wordCount} mot{wordCount > 1 ? "s" : ""} • {body.length} caractère
              {body.length > 1 ? "s" : ""}
            </span>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={sending}
            >
              {sending ? "Publication en cours..." : "Publier l'article"}
            </button>
          </div>
        </form>

        {message && (
          <p className={`status-banner ${statusType || "error"}`}>{message}</p>
        )}
      </div>
    </div>
  );
}
