import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";
import { Link } from "react-router-dom";
import { useState } from "react";
import PostCard from "../components/PostCard";

export default function PostsList() {
    const [search, setSearch] = useState("");
    const { data: posts, loading, error } = useFetch(API_URL + "/posts");

    if (loading) {
        return <p>Chargement...</p>
    }

    if (error) {
        return <p className="erreur">{error}</p>
    }

    const filtered = posts.filter((post) => post.title.toLowerCase().includes(search.toLowerCase()));

    return (
        <div>
            <h1>Liste des articles</h1>
            <input 
                type="search" 
                placeholder="Rechercher un article..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
            <p>{filtered.length} article(s) trouve(s)</p>
            {filtered.map((post) => (
                <PostCard key={post.id} post={post} />
            ))}
        </div>
    )
}