import { createContext, useState, useEffect, useContext } from 'react';

// Crear el contexto
const FavoritesContext = createContext();

// Hook personalizado para usar el contexto
export const useFavorites = () => useContext(FavoritesContext);

/**
 * Provider para gestionar el estado de favoritos
 */
export const FavoritesProvider = ({ children }) => {
    // Inicializar estado desde localStorage
    const [favorites, setFavorites] = useState(() => {
        try {
            const storedFavorites = localStorage.getItem('favorites');
            return storedFavorites ? JSON.parse(storedFavorites) : [];
        } catch (error) {
            console.error("Error leyendo localStorage:", error);
            return [];
        }
    });

    // Persistir en localStorage cuando cambian los favoritos
    useEffect(() => {
        try {
            localStorage.setItem('favorites', JSON.stringify(favorites));
        } catch (error) {
            console.error("Error guardando en localStorage:", error);
        }
    }, [favorites]);

    // Añadir un personaje a favoritos
    const addFavorite = (character) => {
        setFavorites((prev) => {
            if (prev.some(fav => fav.id === character.id)) return prev;
            // Añadimos propiedad notes inicial vacía
            return [...prev, { ...character, notes: '' }];
        });
    };

    // Eliminar de favoritos
    const removeFavorite = (id) => {
        setFavorites((prev) => prev.filter(char => char.id !== id));
    };

    // Actualizar nota de un favorito
    const updateFavoriteNote = (id, note) => {
        setFavorites((prev) =>
            prev.map(char =>
                char.id === id ? { ...char, notes: note } : char
            )
        );
    };

    return (
        <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, updateFavoriteNote }}>
            {children}
        </FavoritesContext.Provider>
    );
};
