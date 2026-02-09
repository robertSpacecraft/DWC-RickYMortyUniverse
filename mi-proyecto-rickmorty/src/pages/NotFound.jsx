import { Link } from 'react-router-dom';

export const NotFound = () => {
    return (
        <div className="page not-found">
            <h1>404</h1>
            <p>¡Vaya! Parece que te has perdido en el multiverso.</p>
            <Link to="/" className="btn-home">Volver a casa</Link>
        </div>
    );
};
