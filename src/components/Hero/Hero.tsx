import { lazy, Suspense, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Info, Volume2, VolumeX } from 'lucide-react';
import type { Movie } from '../../types/movie';
import { requests } from '../../utils/requests';
import { loadCategory } from '../../hooks/useMovies';
import { imageUrl } from '../../utils/constants';
import { getTitle, getYear, matchPercent, pickTrailer, truncate } from '../../utils/format';
import Modal from '../Modal/Modal';
import './hero.css';

const TrailerPlayer = lazy(() => import('../TrailerPlayer/TrailerPlayer'));

const Hero = () => {
  const [movie, setMovie] = useState<Movie | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [trailerKey, setTrailerKey] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const loadFeatured = async () => {
      try {
        const originals = (await loadCategory('netflixOriginals')).filter((m) => m.backdrop_path);
        if (originals.length === 0) return;

        const featured = originals[Math.floor(Math.random() * originals.length)];
        if (cancelled) return;
        setMovie(featured);

        const details = await requests.fetchMovieDetails(featured.id, 'tv');
        if (!cancelled) setTrailerKey(pickTrailer(details.data.videos?.results));
      } catch (error) {
        console.error('Erro ao carregar filme destaque:', error);
      }
    };

    loadFeatured();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!movie) {
    return <div className="hero__loading" />;
  }

  const year = getYear(movie);

  return (
    <div className="hero">
      <div className="hero__background">
        {trailerKey ? (
          <div className="hero__video-container">
            <Suspense fallback={null}>
              <TrailerPlayer videoKey={trailerKey} muted={isMuted} />
            </Suspense>
            <div className="hero__video-overlay" />
          </div>
        ) : (
          <div
            className="hero__image"
            style={{ backgroundImage: `url(${imageUrl(movie.backdrop_path, 'original')})` }}
          />
        )}

        <div className="hero__gradient" />
      </div>

      <div className="hero__content">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hero__title"
        >
          {getTitle(movie)}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="hero__metadata"
        >
          <span className="hero__rating">{matchPercent(movie.vote_average)}% relevante</span>
          {year && <span className="hero__year">{year}</span>}
          {movie.adult && <span className="hero__maturity">18+</span>}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="hero__description"
        >
          {truncate(movie.overview, 150)}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="hero__buttons"
        >
          <button className="hero__button hero__button--play" onClick={() => setShowModal(true)}>
            <Play fill="currentColor" size={24} />
            Assistir
          </button>

          <button className="hero__button hero__button--info" onClick={() => setShowModal(true)}>
            <Info size={24} />
            Mais informações
          </button>
        </motion.div>
      </div>

      {trailerKey && (
        <button
          className="hero__mute-btn"
          onClick={() => setIsMuted(!isMuted)}
          aria-label={isMuted ? 'Ativar som' : 'Desativar som'}
        >
          {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
        </button>
      )}

      {showModal && <Modal movie={movie} onClose={() => setShowModal(false)} />}
    </div>
  );
};

export default Hero;
