import { useState } from "react"
import { useNavigate } from "react-router-dom";
import { API_URL } from "../api";

export default function NewPost() {
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    const [sending, setSending] = useState(false);
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();

        if (title.trim() === "" || body.trim() === "") {
            setMessage("Tous les champs sont obligatoire.");
            return;
        }
        
        setSending(true);

        try {
            const res = await fetch(API_URL + "/posts", {
                method: "POST",
                headers: { "Content-Type" : "Application/json"},
                body: JSON.stringify({title: title, body: body, userId: 1})
            });

            if (!res.ok) {
                throw new Error("Erreur: " + res.status)
            }

            const created = await res.json();
            setMessage("Article cree avec l'id " + created.id + " (simulation).");
            setTimeout(() => navigate("/articles"), 1500)
        } catch (err) {
            setMessage("Echec de l'envoi, ressayez.");
            setSending(false);
        }
    }

    return (
        <div>
            <h1>Nouvel article</h1>
            <form onSubmit={handleSubmit}>
                <input 
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Titre"
                />
                <br />
                <textarea 
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder="Contenu"
                />
                <br />
                <button disabled={sending}>
                    {sending ? "Envoi..." : "Publier"}
                </button>
            </form>
            {message && <p>{message}</p>}
        </div>
    )
}