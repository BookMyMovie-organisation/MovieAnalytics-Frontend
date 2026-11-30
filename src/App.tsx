import { BrowserRouter, Routes, Route, NavLink} from 'react-router';
import DashboardPage from './pages/DashboardPage';
import CataloguePage from './pages/CataloguePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import MovieDetailPage from './pages/MovieDetailPage';
import CreditsPage from './pages/CreditsPage';
import './pages/pages.css';

function App() {
  return (
    <BrowserRouter>
      <header className="navbar">
        <NavLink to="/" className="brand">
          <span className="brand-icon">🎬</span>
          <span>
            Movie<span className="brand-accent">Analytics</span>
          </span>
        </NavLink>

        <nav className="nav-links">
          <NavLink to="/" end>Tableau de bord</NavLink>
          <NavLink to="/catalogue">Catalogue</NavLink>
          <NavLink to="/credits">Crédits</NavLink>
        </nav>

        <div className="nav-auth">
          <NavLink to="/login" className="login-link">
            Connexion
          </NavLink>
          <NavLink to="/register" className="register-link">
            S'inscrire
          </NavLink>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/catalogue" element={<CataloguePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/movies/:tmdbId"
          element={<MovieDetailPage />}
        />
        <Route path="/credits" element={<CreditsPage />} />
        <Route path="*" element={<main><h2>Page introuvable</h2></main>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
