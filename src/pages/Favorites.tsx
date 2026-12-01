import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import Thumbnail from '../components/Thumbnail/Thumbnail';
import Footer from '../components/Footer/Footer';
import { useFavorites } from '../hooks/useFavorites';
import { favoriteKey } from '../store/favoritesStore';
import './favorites.css';

const Favorites = () => {
  const { favorites, favoritesCount } = useFavorites();

  return (
    <main className="favorites">
      <div className="favorites__header">
        <h1 className="favorites__title">
          <Heart className="favorites__icon" size={32} />
          Minha Lista
        </h1>
        <p className="favorites__count">
          {favoritesCount} {favoritesCount === 1 ? 'título' : 'títulos'}
        </p>
      </div>

      {favorites.length === 0 ? (
        <div className="favorites__empty">
          <Heart size={64} className="favorites__empty-icon" />
          <h2>Sua lista está vazia</h2>
          <p>Adicione filmes e séries para assistir mais tarde.</p>
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="favorites__grid"
        >
          {favorites.map((movie, index) => (
            <motion.div
              key={favoriteKey(movie)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Thumbnail movie={movie} isLarge />
            </motion.div>
          ))}
        </motion.div>
      )}
      
      <Footer />
    </main>
  );
};

export default Favorites;