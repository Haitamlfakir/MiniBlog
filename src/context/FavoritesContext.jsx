import { createContext, useContext, useState, useEffect } from "react";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
    const [favorites, setFavorites] = useState(() => {
        const saved = localStorage.getItem("favoris");
        if (saved) {
            return JSON.parse(saved);
        }
        return [];
    });

    useEffect(() => {
        localStorage.setItem("favoris", JSON.stringify(favorites));
    }, [favorites]);

    function isFavorite(id) {
        return favorites.some((p) => p.id === id);
    }

    function toggleFavorite(post) {
        if (isFavorite(post.id)) {
            setFavorites(favorites.filter((p) => p.id !== post.id));
        } else {
            setFavorites([...favorites, post]);
        }
    }

    return (
        <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite }}>
            {children}
        </FavoritesContext.Provider>
    );
}

export function useFavorites() {
    return useContext(FavoritesContext);
}