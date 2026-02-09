import { useState, useEffect } from 'react';
import { useFetch } from '../hooks/useFetch';
import { CharacterGrid } from '../components/CharacterGrid';
import { Character } from '../api/Character';

/**
 * Página principal: Buscador y listado de personajes
 */
export const Home = () => {
    const [searchTerm, setSearchTerm] = useState('');
    // Empezar con personajes default o vacío. La API soporta 'https://rickandmortyapi.com/api/character'
    const [url, setUrl] = useState('https://rickandmortyapi.com/api/character');

    const { data, loading, error } = useFetch(url);
    const [characters, setCharacters] = useState([]);

    // Actualizar URL cuando cambia el término de búsqueda (con un pequeño debounce manual o directo)
    useEffect(() => {
        const timer = setTimeout(() => {
            if (searchTerm) {
                setUrl(`https://rickandmortyapi.com/api/character/?name=${searchTerm}`);
            } else {
                setUrl('https://rickandmortyapi.com/api/character');
            }
        }, 500); // 500ms debounce

        return () => clearTimeout(timer);
    }, [searchTerm]);

    // Transformar datos de API a modelos Character cuando llega la data
    useEffect(() => {
        if (data && data.results) {
            const modeledCharacters = data.results.map(charData => new Character(charData));
            setCharacters(modeledCharacters);
        } else if (data && data.error) {
            // API de Rick y Morty devuelve error si no encuentra nada
            setCharacters([]);
        }
    }, [data]);

    return (
        <div className="page home-page">
            <h1>Explorador de Personajes</h1>

            <div className="search-bar">
                <input
                    type="text"
                    placeholder="Buscar personaje..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {loading && <p>Cargando...</p>}
            {error && !loading && <p className="error-text">No se encontraron resultados.</p>}

            {!loading && !error && (
                <CharacterGrid characters={characters} />
            )}
        </div>
    );
};
