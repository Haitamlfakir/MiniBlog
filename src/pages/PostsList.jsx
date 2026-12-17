import { useEffect, useState } from "react"
import { API_URL } from "../api";
import { Link } from "react-router-dom";

export default function PostsList() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch(API_URL + "/posts")
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Erreur: " + res.status);
                }
                return res.json();
            })
            .then((data) => setPosts(data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false))
    }, []);

    if (loading) {
        return <p>Chargement...</p>
    }

    if (error) {
        return <p className="erreur">{error}</p>
    }

    return (
        <div>
            <h1>Liste des articles</h1>
            <ul>
                {posts.map((post) => (
                    <li key={post.id}>
                        <Link to={"/articles" + post.id}>{post.title}</Link>
                    </li>
                ))}
            </ul>
        </div>
    )
}