import { useState } from 'react';

/**
 * Formulario para editar notas de viaje con validación
 * @param {Object} character - El personaje al que asociar la nota
 * @param {Function} onSave - Función para guardar la nota
 */
export const NotesForm = ({ character, onSave }) => {
    const [note, setNote] = useState(character.notes || '');
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setNote(e.target.value);
        if (error) setError('');
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (note.trim().length < 5) {
            setError('La nota debe tener al menos 5 caracteres.');
            return;
        }
        onSave(character.id, note);
        // Vaciar error si hubo éxito (feedback visual podría añadirse)
        alert('Nota guardada correctamente!');
    };

    return (
        <form onSubmit={handleSubmit} className="notes-form">
            <label htmlFor={`note-${character.id}`}>Notas de viaje:</label>
            <textarea
                id={`note-${character.id}`}
                value={note}
                onChange={handleChange}
                placeholder="Escribe tus notas aquí..."
            />
            {error && <p className="error-msg">{error}</p>}
            <button type="submit">Guardar Nota</button>
        </form>
    );
};
