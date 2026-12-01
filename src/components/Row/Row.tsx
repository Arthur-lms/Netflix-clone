import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Thumbnail from '../Thumbnail/Thumbnail';
import useMovies, { type Category } from '../../hooks/useMovies';
import type { Movie } from '../../types/movie';
import { favoriteKey } from '../../store/favoritesStore';
import './row.css';

interface RowProps {
  title: string;
  // busca a categoria na API...
  category?: Category;
  // ...ou recebe os filmes prontos (ex.: Minha Lista)
  movies?: Movie[];
  isLargeRow?: boolean;
}

const Row = ({ title, category, movies: providedMovies, isLargeRow = false }: RowProps) => {
  const rowRef = useRef<HTMLDivElement>(null);
  const [isMoved, setIsMoved] = useState(false);
  const fetched = useMovies(providedMovies ? null : category ?? null);

  const movies = providedMovies ?? fetched.movies;
  const loading = providedMovies ? false : fetched.loading;
  const error = providedMovies ? null : fetched.error;

  const handleClick = (direction: 'left' | 'right') => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo =
        direction === 'left' ? scrollLeft - clientWidth * 0.8 : scrollLeft + clientWidth * 0.8;
      rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  if (loading) {
    return (
      <div className="row">
        <h2 className="row__title">{title}</h2>
        <div className="row__loading">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="row__skeleton" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="row">
        <h2 className="row__title">{title}</h2>
        <p className="row__error">
          {error}{' '}
          <button className="row__retry" onClick={fetched.refetch}>
            Tentar de novo
          </button>
        </p>
      </div>
    );
  }

  if (movies.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="row"
    >
      <h2 className="row__title">{title}</h2>

      <div className="row__container">
        <button
          className={`row__arrow row__arrow--left ${!isMoved ? 'row__arrow--hidden' : ''}`}
          onClick={() => handleClick('left')}
          aria-label="Rolar para esquerda"
        >
          <ChevronLeft size={40} />
        </button>

        <div
          ref={rowRef}
          className={`row__posters ${isLargeRow ? 'row__posters--large' : ''}`}
          onScroll={(e) => setIsMoved(e.currentTarget.scrollLeft > 0)}
        >
          {movies.map((movie, index) => (
            <Thumbnail
              key={favoriteKey(movie)}
              movie={movie}
              isLarge={isLargeRow}
              index={index}
            />
          ))}
        </div>

        <button
          className="row__arrow row__arrow--right"
          onClick={() => handleClick('right')}
          aria-label="Rolar para direita"
        >
          <ChevronRight size={40} />
        </button>
      </div>
    </motion.div>
  );
};

export default Row;
