import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Thumbnail from '../Thumbnail/Thumbnail';
import useMovies from '../../hooks/useMovies';
import './row.css';

interface RowProps {
  title: string;
  category: string;
  isLargeRow?: boolean;
}

const Row = ({ title, category, isLargeRow = false }: RowProps) => {
  const rowRef = useRef<HTMLDivElement>(null);
  const [isMoved, setIsMoved] = useState(false);
  const { movies, loading, error } = useMovies(category);

  const handleClick = (direction: 'left' | 'right') => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === 'left' 
        ? scrollLeft - clientWidth * 0.8
        : scrollLeft + clientWidth * 0.8;
      
      rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
      setIsMoved(scrollTo > 0);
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
        <p className="row__error">{error}</p>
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
        {/* Botão Esquerda */}
        <button 
          className={`row__arrow row__arrow--left ${!isMoved ? 'row__arrow--hidden' : ''}`}
          onClick={() => handleClick('left')}
          aria-label="Rolar para esquerda"
        >
          <ChevronLeft size={40} />
        </button>

        {/* Lista de Filmes */}
        <div 
          ref={rowRef}
          className={`row__posters ${isLargeRow ? 'row__posters--large' : ''}`}
        >
          {movies.map((movie, index) => (
            <Thumbnail 
              key={`${movie.id}-${index}`}
              movie={movie}
              isLarge={isLargeRow}
              index={index}
            />
          ))}
        </div>

        {/* Botão Direita */}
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