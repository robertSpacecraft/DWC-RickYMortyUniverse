import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

/**
 * Tarjeta para mostrar resumen de un personaje
 * @param {Object} character - Objeto Character
 */
export const CharacterCard = ({ character }) => {
    const { favorites, addFavorite, removeFavorite } = useFavorites();

    const isFavorite = favorites.some((fav) => fav.id === character.id);

    const handleFavoriteClick = (e) => {
        e.preventDefault(); // Evitar navegación si está dentro de un Link (aunque aquí usaremos botón separado)
        if (isFavorite) {
            removeFavorite(character.id);
        } else {
            addFavorite(character);
        }
    };

    return (
        <div className="character-card">
            <img src={character.image} alt={character.name} className="card-image" />
            <div className="card-content">
                <h3>{character.name}</h3>
                <p>Has notes: {character.notes ? 'Yes' : 'No'}</p>
                {/* Mostramos status y especie por ahora */}
                <p>{character.status} - {character.species}</p>

                <div className="card-actions">
                    <Link to={`/personaje/${character.id}`} className="btn-details">
                        Ver Detalle
                    </Link>
                    <button
                        onClick={handleFavoriteClick}
                        className={`btn-fav ${isFavorite ? 'active' : ''}`}
                    >
                        {isFavorite ? '❤️' : '🤍'}
                    </button>
                </div>
            </div>
        </div>
    );
};
