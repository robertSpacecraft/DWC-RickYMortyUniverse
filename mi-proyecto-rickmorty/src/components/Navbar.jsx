import { NavLink } from 'react-router-dom';

/**
 * Componente de navegación persistente
 */
export const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="navbar-container">
                <NavLink to="/" className="navbar-logo">
                    Rick & Morty Explorer
                </NavLink>
                <ul className="navbar-menu">
                    <li>
                        <NavLink
                            to="/"
                            className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
                        >
                            Inicio
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/favoritos"
                            className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
                        >
                            Favoritos
                        </NavLink>
                    </li>
                </ul>
            </div>
        </nav>
    );
};
