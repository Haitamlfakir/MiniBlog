import PostCard from "../components/PostCard";
import { useFavorites } from "../context/FavoritesContext"

export default function Favorites() {
    const { favorites } = useFavorites();

    return (
        <div>
            <h1>Mes favoris</h1>
            {favorites.length === 0 && <p>Aucun favori pour le moment</p>}
            {favorites.map((post) => (
                <PostCard key={post.id} post={post} />
            ))}
        </div>
    )
}