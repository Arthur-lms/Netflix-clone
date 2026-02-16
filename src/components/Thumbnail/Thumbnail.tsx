import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Plus, Check, ThumbsUp, ChevronDown } from 'lucide-react';
import type { Movie } from '../../types/movie';
import { useFavorites } from '../../hooks/useFavorites';
import { IMAGE_SIZES, TMDB_IMAGE_URL } from '../../utils/constants';
import Modal from '../Modal/Modal';
import './thumbnail.css';

interface ThumbnailProps {
  movie: Movie;
  isLarge?: boolean;
  index?: number;
}

const Thumbnail = ({ movie, isLarge = false, index = 0 }: ThumbnailProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const { isFavorite, toggleFavorite } = useFavorites();

  const imageUrl = isLarge
    ? `${TMDB_IMAGE_URL}/${IMAGE_SIZES.large}${movie.poster_path}`
    : `${TMDB_IMAGE_URL}/${IMAGE_SIZES.medium}${movie.backdrop_path || movie.poster_path}`;

  const title = movie.title || movie.name || movie.original_name;
  const isLiked = isFavorite(movie.id);

  // Delay baseado no índice para animação escalonada
  const delay = index * 0.05;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, delay }}
        className={`thumbnail ${isLarge ? 'thumbnail--large' : ''}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="thumbnail__image-container">
          <img
            src={imageUrl}
            alt={title}
            className="thumbnail__image"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src = '/placeholder-movie.png';
            }}
          />
          
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="thumbnail__overlay"
              >
                <div className="thumbnail__actions">
                  <button 
                    className="thumbnail__btn thumbnail__btn--play"
                    onClick={() => setShowModal(true)}
                    aria-label="Assistir"
                  >
                    <Play fill="currentColor" size={20} />
                  </button>
                  
                  <button 
                    className={`thumbnail__btn ${isLiked ? 'thumbnail__btn--liked' : ''}`}
                    onClick={() => toggleFavorite(movie)}
                    aria-label={isLiked ? 'Remover da lista' : 'Adicionar à lista'}
                  >
                    {isLiked ? <Check size={20} /> : <Plus size={20} />}
                  </button>
                  
                  <button 
                    className="thumbnail__btn"
                    aria-label="Curtir"
                  >
                    <ThumbsUp size={18} />
                  </button>
                  
                  <button 
                    className="thumbnail__btn thumbnail__btn--more"
                    onClick={() => setShowModal(true)}
                    aria-label="Mais informações"
                  >
                    <ChevronDown size={20} />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Info expandível no hover */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="thumbnail__info"
            >
              <h3 className="thumbnail__title">{title}</h3>
              <div className="thumbnail__metadata">
                <span className="thumbnail__match">
                  {Math.round((movie.vote_average || 0) * 10)}% Match
                </span>
                <span className="thumbnail__age">13+</span>
                <span className="thumbnail__duration">2h 15m</span>
              </div>
              <div className="thumbnail__genres">
                <span>Suspense</span>
                <span>•</span>
                <span>Ação</span>
                <span>•</span>
                <span>Épico</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {showModal && (
        <Modal movie={movie} onClose={() => setShowModal(false)} />
      )}
    </>
  );
};

export default Thumbnail;