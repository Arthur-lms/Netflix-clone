import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Bell, User, Menu, X, Heart } from 'lucide-react';
import useScroll from '../../hooks/useScroll';
import { useFavorites } from '../../hooks/useFavorites';
import './navbar.css';

const SEARCH_DELAY_MS = 400;

const Navbar = () => {
  const isScrolled = useScroll(50);
  const location = useLocation();
  const navigate = useNavigate();
  const { favoritesCount } = useFavorites();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const searchTimer = useRef<number | undefined>(undefined);

  const navLinks = [
    { name: 'Início', path: '/' },
    { name: 'Séries', path: '/series' },
    { name: 'Filmes', path: '/movies' },
    { name: 'Minha Lista', path: '/favorites', badge: favoritesCount },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const goToSearch = (value: string) => {
    const term = value.trim();
    if (!term) return;
    // dentro da busca, troca a URL em vez de empilhar uma entrada no histórico a cada pausa
    navigate(`/search?q=${encodeURIComponent(term)}`, { replace: location.pathname === '/search' });
  };

  const handleSearchChange = (value: string) => {
    setQuery(value);
    window.clearTimeout(searchTimer.current);
    searchTimer.current = window.setTimeout(() => goToSearch(value), SEARCH_DELAY_MS);
  };

  // limpa o temporizador ao desmontar
  useEffect(() => () => window.clearTimeout(searchTimer.current), []);

  // saiu da busca (clicou em Início, Séries...): fecha e limpa o campo
  useEffect(() => {
    if (location.pathname !== '/search') {
      window.clearTimeout(searchTimer.current);
      setQuery('');
      setIsSearchOpen(false);
    }
  }, [location.pathname]);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}
    >
      <div className="navbar__container">
        <div className="navbar__left">
          <Link to="/" className="navbar__logo">
            <span className="navbar__logo-text">NETFLIX</span>
          </Link>

          <ul className="navbar__links navbar__links--desktop">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`navbar__link ${isActive(link.path) ? 'navbar__link--active' : ''}`}
                >
                  {link.name}
                  {link.badge ? <span className="navbar__badge">{link.badge}</span> : null}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="navbar__right">
          <div className={`navbar__search ${isSearchOpen ? 'navbar__search--open' : ''}`}>
            <button
              className="navbar__icon-btn"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              aria-label="Buscar"
            >
              <Search size={20} />
            </button>
            <AnimatePresence>
              {isSearchOpen && (
                <motion.input
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 200, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  type="text"
                  placeholder="Títulos, pessoas, gêneros"
                  aria-label="Buscar títulos"
                  className="navbar__search-input"
                  value={query}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      window.clearTimeout(searchTimer.current);
                      goToSearch(query);
                    }
                  }}
                  autoFocus
                />
              )}
            </AnimatePresence>
          </div>

          <button className="navbar__icon-btn navbar__icon-btn--desktop" aria-label="Notificações">
            <Bell size={20} />
            <span className="navbar__notification-dot" />
          </button>

          <div className="navbar__profile">
            <button className="navbar__icon-btn" aria-label="Perfil">
              <User size={20} />
            </button>
          </div>

          <button
            className="navbar__menu-btn navbar__menu-btn--mobile"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="navbar__mobile-menu"
          >
            <ul className="navbar__mobile-links">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className={`navbar__mobile-link ${isActive(link.path) ? 'navbar__mobile-link--active' : ''}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name === 'Minha Lista' && <Heart size={16} />}
                    {link.name}
                    {link.badge ? <span className="navbar__mobile-badge">{link.badge}</span> : null}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
