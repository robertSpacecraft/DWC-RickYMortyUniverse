import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { FavoritesProvider } from './context/FavoritesContext';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { CharacterDetail } from './pages/CharacterDetail';
import { Favorites } from './pages/Favorites';
import { NotFound } from './pages/NotFound';
import './index.css';

function App() {
  return (
    <FavoritesProvider>
      <Router>
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/personaje/:id" element={<CharacterDetail />} />
            <Route path="/favoritos" element={<Favorites />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </Router>
    </FavoritesProvider>
  );
}

export default App;
