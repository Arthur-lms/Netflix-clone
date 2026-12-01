import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { X, Play, Plus, Check, Volume2, VolumeX } from 'lucide-react';
import type { Movie, MovieDetails } from '../../types/movie';
import { useFavorites } from '../../hooks/useFavorites';
import { requests } from '../../utils/requests';
import { imageUrl } from '../../utils/constants';
import { getMediaType, getTitle, getYear, matchPercent, pickTrailer } from '../../utils/format';
import './modal.css';

const TrailerPlayer = lazy(() => import('../TrailerPlayer/TrailerPlayer'));

interface ModalProps {
  movie: Movie;
  onClose: () => void;
}

const Modal = ({ movie, onClose }: ModalProps) => {
  const [details, setDetails] = useState<MovieDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const closeRef = useRef<HTMLButtonElement>(null);
  const { isFavorite, toggleFavorite } = useFavorites();

  const mediaType = getMediaType(movie);
  const isLiked = isFavorite(movie);

  // uma única chamada traz detalhes, trailers e elenco
  useEffect(() => {
    let cancelled = false;

    requests
      .fetchMovieDetails(movie.id, mediaType)
      .then((res) => {
        if (!cancelled) setDetails(res.data);
      })
      .catch((error) => console.error('Erro ao buscar detalhes:', error))
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [movie.id, mediaType]);

  // bloqueia o scroll da página enquanto o modal está aberto e devolve o valor anterior ao fechar
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const title = getTitle(movie);
  const year = getYear(movie);
  const trailerKey = pickTrailer(details?.videos?.results);
  const minutes = details?.runtime || details?.episode_run_time?.[0];
  const seasons = details?.number_of_seasons;
  const cast = details?.credits?.cast?.slice(0, 5).map((person) => person.name).join(', ');
  const genres = details?.genres?.map((g) => g.name).join(', ');

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="modal__overlay"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="modal__content"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={closeRef} className="modal__close" onClick={onClose} aria-label="Fechar">
          <X size={24} />
        </button>

        <div className="modal__hero">
          {trailerKey ? (
            <div className="modal__video-container">
              <Suspense fallback={null}>
                <TrailerPlayer videoKey={trailerKey} muted={isMuted} />
              </Suspense>
              <div className="modal__video-gradient" />

              <button
                className="modal__mute-btn"
                onClick={() => setIsMuted(!isMuted)}
                aria-label={isMuted ? 'Ativar som' : 'Desativar som'}
              >
                {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
              </button>
            </div>
          ) : (
            <div
              className="modal__image"
              style={{ backgroundImage: `url(${imageUrl(movie.backdrop_path, 'large')})` }}
            >
              <div className="modal__image-gradient" />
            </div>
          )}

          <div className="modal__hero-info">
            <motion.h1
              id="modal-title"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="modal__title"
            >
              {title}
            </motion.h1>

            <div className="modal__actions">
              <button
                className="modal__btn modal__btn--play"
                disabled={!trailerKey}
                onClick={() => setIsMuted(false)}
              >
                <Play fill="currentColor" size={24} />
                Assistir trailer
              </button>

              <button
                className="modal__btn modal__btn--list"
                onClick={() => toggleFavorite(movie)}
                aria-label={isLiked ? 'Remover da lista' : 'Adicionar à lista'}
              >
                {isLiked ? <Check size={24} /> : <Plus size={24} />}
              </button>
            </div>
          </div>
        </div>

        <div className="modal__details">
          <div className="modal__main">
            <div className="modal__metadata">
              <span className="modal__match">{matchPercent(movie.vote_average)}% relevante</span>
              {year && <span className="modal__year">{year}</span>}
              {minutes ? <span className="modal__runtime">{minutes} min</span> : null}
              {seasons ? (
                <span className="modal__seasons">
                  {seasons} {seasons > 1 ? 'temporadas' : 'temporada'}
                </span>
              ) : null}
            </div>

            <p className="modal__overview">{movie.overview || 'Sem sinopse disponível.'}</p>
          </div>

          <div className="modal__sidebar">
            <div className="modal__info-row">
              <span className="modal__label">Elenco:</span>
              <span className="modal__value">{loading ? 'Carregando…' : cast || 'Não informado'}</span>
            </div>

            <div className="modal__info-row">
              <span className="modal__label">Gêneros:</span>
              <span className="modal__value">{loading ? 'Carregando…' : genres || 'Não informado'}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
};

export default Modal;
