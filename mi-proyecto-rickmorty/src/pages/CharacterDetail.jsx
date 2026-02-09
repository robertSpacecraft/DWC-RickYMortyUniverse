import { useParams, useNavigate } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { Character } from '../api/Character';
import { useFavorites } from '../context/FavoritesContext';

export const CharacterDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { data, loading, error } = useFetch(`https://rickandmortyapi.com/api/character/${id}`);
    const { favorites, addFavorite, removeFavorite } = useFavorites();

    if (loading) return <p>Cargando detalles...</p>;
    if (error) return <p>Error cargando personaje: {error}</p>;
    if (!data) return null;

    const character = new Character(data);
    const isFavorite = favorites.some(fav => fav.id === character.id);

    const toggleFavorite = () => {
        if (isFavorite) {
            removeFavorite(character.id);
        } else {
            addFavorite(character);
        }
    };

    return (
        <div className="page character-detail">
            <button onClick={() => navigate(-1)} className="btn-back">← Volver</button>

            <div className="detail-container">
                <img src={character.image} alt={character.name} />
                <div className="detail-info">
                    <h2>{character.name}</h2>
                    <p><strong>Status:</strong> {character.status}</p>
                    <p><strong>Species:</strong> {character.species}</p>
                    <p><strong>Gender:</strong> {character.gender}</p>
                    <p><strong>Origin:</strong> {character.origin}</p>
                    <p><strong>Location:</strong> {character.location}</p>

                    <button
                        className={`btn-fav-large ${isFavorite ? 'active' : ''}`}
                        onClick={toggleFavorite}
                    >
                        {isFavorite ? 'Eliminar de Favoritos' : 'Añadir a Favoritos'}
                    </button>
                </div>
            </div>
        </div>
    );
};
