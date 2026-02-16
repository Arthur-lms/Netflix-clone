import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Bell, User, Menu, X, Heart } from 'lucide-react';
import useScroll from '../../hooks/useScroll';
import { useFavorites } from '../../hooks/useFavorites';
import './navbar.css';

const Navbar = () => {
  const isScrolled = useScroll(50);
  const location = useLocation();
  const { favoritesCount } = useFavorites();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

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

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}
    >
      <div className="navbar__container">
        {/* Logo e Links Desktop */}
        <div className="navbar__left">
          <Link to="/" className="navbar__logo">
            <img 
              src="/netflix-logo.png" 
              alt="Netflix" 
              className="navbar__logo-img"
              onError={(e) => {
                // Fallback se imagem não carregar
                e.currentTarget.style.display = 'none';
                e.currentTarget.parentElement!.innerHTML = '<span class="navbar__logo-text">NETFLIX</span>';
              }}
            />
          </Link>

          <ul className="navbar__links navbar__links--desktop">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`navbar__link ${isActive(link.path) ? 'navbar__link--active' : ''}`}
                >
                  {link.name}
                  {link.badge ? (
                    <span className="navbar__badge">{link.badge}</span>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Ícones da Direita */}
        <div className="navbar__right">
          {/* Search */}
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
                  className="navbar__search-input"
                  autoFocus
                />
              )}
            </AnimatePresence>
          </div>

          {/* Notificações */}
          <button className="navbar__icon-btn navbar__icon-btn--desktop" aria-label="Notificações">
            <Bell size={20} />
            <span className="navbar__notification-dot" />
          </button>

          {/* Perfil */}
          <div className="navbar__profile">
            <button className="navbar__icon-btn" aria-label="Perfil">
              <User size={20} />
            </button>
          </div>

          {/* Menu Mobile */}
          <button 
            className="navbar__menu-btn navbar__menu-btn--mobile"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Menu Mobile Dropdown */}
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
                    {link.badge ? (
                      <span className="navbar__mobile-badge">{link.badge}</span>
                    ) : null}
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