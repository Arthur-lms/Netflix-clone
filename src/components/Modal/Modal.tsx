import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Plus, Check, ThumbsUp, Volume2, VolumeX } from 'lucide-react';
import ReactPlayer from 'react-player/youtube';
import type { Movie, MovieDetails } from '../../types/movie';
import { useFavorites } from '../../hooks/useFavorites';
import { requests } from '../../utils/requests';
import { IMAGE_SIZES, TMDB_IMAGE_URL } from '../../utils/constants';
import './modal.css';

interface ModalProps {
  movie: Movie;
  onClose: () => void;
}

const Modal = ({ movie, onClose }: ModalProps) => {
  const [details, setDetails] = useState<MovieDetails | null>(null);
  const [trailerKey, setTrailerKey] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const { isFavorite, toggleFavorite } = useFavorites();

  const isLiked = isFavorite(movie.id);
  const mediaType = movie.media_type === 'tv' || movie.first_air_date ? 'tv' : 'movie';

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const [detailsRes, videosRes] = await Promise.all([
          requests.fetchMovieDetails(movie.id, mediaType),
          requests.fetchVideos(movie.id, mediaType),
        ]);

        setDetails(detailsRes.data);
        
        // Buscar trailer
        const videos = videosRes.data.results;
        const trailer = videos.find(
          (v: any) => v.type === 'Trailer' && v.site === 'YouTube' && v.official
        ) || videos.find(
          (v: any) => v.type === 'Trailer' && v.site === 'YouTube'
        ) || videos[0];
        
        if (trailer) {
          setTrailerKey(trailer.key);
        }
      } catch (error) {
        console.error('Erro ao buscar detalhes:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
    
    // Bloquear scroll do body
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [movie.id, mediaType]);

  // Fechar com ESC
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const backdropUrl = movie.backdrop_path 
    ? `${TMDB_IMAGE_URL}/${IMAGE_SIZES.original}${movie.backdrop_path}`
    : '';

  const title = movie.title || movie.name || movie.original_name;
  const releaseYear = new Date(
    movie.release_date || movie.first_air_date || ''
  ).getFullYear();

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="modal__overlay"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 50 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="modal__content"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Botão Fechar */}
          <button 
            className="modal__close"
            onClick={onClose}
            aria-label="Fechar"
          >
            <X size={24} />
          </button>

          {/* Hero Section com Vídeo ou Imagem */}
          <div className="modal__hero">
            {trailerKey ? (
              <div className="modal__video-container">
                <ReactPlayer
                  url={`https://www.youtube.com/watch?v=${trailerKey}`}
                  playing={isOpen}
                  loop
                  muted={isMuted}
                  width="100%"
                  height="100%"
                  style={{ position: 'absolute', top: 0, left: 0 }}
                  config={{
                    youtube: {
                      playerVars: {
                        autoplay: 1,
                        controls: 0,
                        modestbranding: 1,
                        rel: 0,
                      },
                    },
                  }}
                />
                <div className="modal__video-gradient" />
                
                {/* Controles de Vídeo */}
                <button 
                  className="modal__mute-btn"
                  onClick={() => setIsMuted(!isMuted)}
                >
                  {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                </button>
              </div>
            ) : (
              <div 
                className="modal__image"
                style={{ backgroundImage: `url(${backdropUrl})` }}
              >
                <div className="modal__image-gradient" />
              </div>
            )}

            {/* Info sobreposta */}
            <div className="modal__hero-info">
              <motion.h1 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="modal__title"
              >
                {title}
              </motion.h1>

              <div className="modal__actions">
                <button className="modal__btn modal__btn--play">
                  <Play fill="currentColor" size={24} />
                  Assistir
                </button>
                
                <button 
                  className="modal__btn modal__btn--list"
                  onClick={() => toggleFavorite(movie)}
                >
                  {isLiked ? <Check size={24} /> : <Plus size={24} />}
                </button>
                
                <button className="modal__btn modal__btn--like">
                  <ThumbsUp size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* Detalhes */}
          <div className="modal__details">
            <div className="modal__main">
              <div className="modal__metadata">
                <span className="modal__match">
                  {Math.round((movie.vote_average || 0) * 10)}% relevante
                </span>
                <span className="modal__year">{releaseYear}</span>
                {details?.runtime && (
                  <span className="modal__runtime">{details.runtime} min</span>
                )}
                {details?.number_of_seasons && (
                  <span className="modal__seasons">
                    {details.number_of_seasons} Temporada
                    {details.number_of_seasons > 1 ? 's' : ''}
                  </span>
                )}
                <span className="modal__quality">HD</span>
              </div>

              <p className="modal__overview">{movie.overview}</p>
            </div>

            <div className="modal__sidebar">
              <div className="modal__info-row">
                <span className="modal__label">Elenco:</span>
                <span className="modal__value">Informações não disponíveis</span>
              </div>
              
              <div className="modal__info-row">
                <span className="modal__label">Gêneros:</span>
                <span className="modal__value">
                  {details?.genres?.map(g => g.name).join(', ') || 'N/A'}
                </span>
              </div>
              
              <div className="modal__info-row">
                <span className="modal__label">Cenas e momentos:</span>
                <span className="modal__value">Empolgantes</span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Modal;