import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Plus, Check, ChevronDown } from 'lucide-react';
import type { Movie } from '../../types/movie';
import { useFavorites } from '../../hooks/useFavorites';
import { imageUrl, PLACEHOLDER_IMAGE } from '../../utils/constants';
import { getTitle, getYear, getGenreNames, matchPercent } from '../../utils/format';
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

  const src = isLarge
    ? imageUrl(movie.poster_path || movie.backdrop_path, 'large')
    : imageUrl(movie.backdrop_path || movie.poster_path, 'medium');

  const title = getTitle(movie);
  const year = getYear(movie);
  const genres = getGenreNames(movie.genre_ids);
  const isLiked = isFavorite(movie);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, delay: index * 0.05 }}
        className={`thumbnail ${isLarge ? 'thumbnail--large' : ''}`}
        tabIndex={0}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsHovered(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setIsHovered(false);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && e.target === e.currentTarget) setShowModal(true);
        }}
      >
        {/* clicar em qualquer parte abre os detalhes (no celular não existe "hover") */}
        <div className="thumbnail__image-container" onClick={() => setShowModal(true)}>
          <img
            src={src}
            alt={title}
            className="thumbnail__image"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.onerror = null; // evita loop se a imagem de reserva também falhar
              e.currentTarget.src = PLACEHOLDER_IMAGE;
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
                    aria-label="Ver detalhes e trailer"
                  >
                    <Play fill="currentColor" size={20} />
                  </button>

                  <button
                    className={`thumbnail__btn ${isLiked ? 'thumbnail__btn--liked' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(movie);
                    }}
                    aria-label={isLiked ? 'Remover da lista' : 'Adicionar à lista'}
                  >
                    {isLiked ? <Check size={20} /> : <Plus size={20} />}
                  </button>

                  <button
                    className="thumbnail__btn thumbnail__btn--more"
                    aria-label="Mais informações"
                  >
                    <ChevronDown size={20} />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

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
                <span className="thumbnail__match">{matchPercent(movie.vote_average)}% relevante</span>
                {year && <span className="thumbnail__duration">{year}</span>}
              </div>
              {genres.length > 0 && (
                <div className="thumbnail__genres">
                  {genres.map((genre, i) => (
                    <span key={genre}>
                      {i > 0 && '• '}
                      {genre}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {showModal && <Modal movie={movie} onClose={() => setShowModal(false)} />}
    </>
  );
};

export default Thumbnail;
