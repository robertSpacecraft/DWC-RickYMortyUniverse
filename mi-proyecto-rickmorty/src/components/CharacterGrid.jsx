import { CharacterCard } from './CharacterCard';

/**
 * Grid para mostrar lista de personajes
 * @param {Array} characters - Array de objetos Character
 */
export const CharacterGrid = ({ characters }) => {
    if (!characters || characters.length === 0) {
        return <p className="no-results">No se encontraron personajes.</p>;
    }

    return (
        <div className="character-grid">
            {characters.map((char) => (
                <CharacterCard key={char.id} character={char} />
            ))}
        </div>
    );
};
