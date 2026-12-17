import { useParams, useNavigate, Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";

export default function UserProfile() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { data: user, loading, error } = useFetch(API_URL + "/users/" + id);
    const {
        data: posts,
        loading: postsLoading,
        error: postsError
    } = useFetch(API_URL + "/users/" + id + "/posts");

    if (loading) {
        return <p>Chargement...</p>
    }

    if (error) {
        return <p className="erreur">{error}</p>
    }

    return (
        <div>
            <button onClick={() => navigate(-1)}>← Retour</button>
            <h1>{user.name}</h1>
            <p>Email : {user.email}</p>
            <p>Ville : {user.address.city}</p>

            <h2>Ses articles</h2>
            {postsLoading && <p>Chargement...</p>}
            {postsError && <p className="erreur">{postsError}</p>}
            <ul>
                {posts && posts.map((post) => (
                    <li key={post.id}>
                        <Link to={"/articles/" + post.id}>{post.title}</Link>
                    </li>
                ))}
            </ul>
        </div>
    )
}