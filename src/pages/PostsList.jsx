import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";
import { Link } from "react-router-dom";

export default function PostsList() {
    const { data: posts, loading, error } = useFetch(API_URL + "/posts");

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
                        <Link to={"/articles/" + post.id}>{post.title}</Link>
                    </li>
                ))}
            </ul>
        </div>
    )
}