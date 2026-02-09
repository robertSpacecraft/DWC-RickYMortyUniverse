import { useFavorites } from '../context/FavoritesContext';
import { NotesForm } from '../components/NotesForm';

export const Favorites = () => {
    const { favorites, removeFavorite, updateFavoriteNote } = useFavorites();

    const handleSaveNote = (id, note) => {
        updateFavoriteNote(id, note);
    };

    if (favorites.length === 0) {
        return (
            <div className="page favorites-page">
                <h1>Mis Favoritos</h1>
                <p>No tienes personajes favoritos guardados aún.</p>
            </div>
        );
    }

    return (
        <div className="page favorites-page">
            <h1>Mis Favoritos ({favorites.length})</h1>
            <div className="favorites-list">
                {favorites.map(char => (
                    <div key={char.id} className="favorite-item">
                        <div className="fav-info">
                            <img src={char.image} alt={char.name} />
                            <div>
                                <h3>{char.name}</h3>
                                <p>{char.species}</p>
                                <button
                                    onClick={() => removeFavorite(char.id)}
                                    className="btn-remove"
                                >
                                    Eliminar
                                </button>
                            </div>
                        </div>

                        <div className="fav-notes">
                            <strong>Nota de viaje:</strong>
                            <p className="current-note">{char.notes || "Sin nota aún..."}</p>
                            <NotesForm character={char} onSave={handleSaveNote} />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
