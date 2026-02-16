import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Info, Volume2, VolumeX } from 'lucide-react';
import ReactPlayer from 'react-player/youtube';
import type { Movie } from '../../types/movie';
import { requests } from '../../utils/requests';
import { IMAGE_SIZES, TMDB_IMAGE_URL } from '../../utils/constants';
import Modal from '../Modal/Modal';
import './hero.css';

const Hero = () => {
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [trailerKey, setTrailerKey] = useState<string | null>(null);

  useEffect(() => {
    const fetchRandomMovie = async () => {
      try {
        const response = await requests.fetchNetflixOriginals();
        const movies = response.data.results;
        // Selecionar filme aleatório
        const randomMovie = movies[Math.floor(Math.random() * movies.length)];
        setMovie(randomMovie);
        
        // Buscar trailer
        if (randomMovie) {
          const detailsRes = await requests.fetchMovieDetails(randomMovie.id, 'tv');
          const videos = detailsRes.data.videos?.results;
          const trailer = videos?.find(
            (v: any) => v.type === 'Trailer' && v.site === 'YouTube'
          );
          if (trailer) {
            setTrailerKey(trailer.key);
          }
        }
      } catch (error) {
        console.error('Erro ao carregar filme destaque:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRandomMovie();
  }, []);

  const truncate = (str: string, n: number) => {
    return str?.length > n ? str.substr(0, n - 1) + '...' : str;
  };

  if (loading || !movie) {
    return <div className="hero__loading" />;
  }

  const backdropUrl = movie.backdrop_path 
    ? `${TMDB_IMAGE_URL}/${IMAGE_SIZES.original}${movie.backdrop_path}`
    : '';

  return (
    <div className="hero">
      {/* Background Image/Video */}
      <div className="hero__background">
        {trailerKey ? (
          <div className="hero__video-container">
            <ReactPlayer
              url={`https://www.youtube.com/watch?v=${trailerKey}`}
              playing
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
            <div className="hero__video-overlay" />
          </div>
        ) : (
          <div 
            className="hero__image"
            style={{ backgroundImage: `url(${backdropUrl})` }}
          />
        )}
        
        {/* Gradient Overlay */}
        <div className="hero__gradient" />
      </div>

      {/* Content */}
      <div className="hero__content">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hero__title"
        >
          {movie?.title || movie?.name || movie?.original_name}
        </motion.h1>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="hero__metadata"
        >
          <span className="hero__rating">
            {Math.round((movie.vote_average || 0) * 10)}% relevante
          </span>
          <span className="hero__year">
            {new Date(movie.first_air_date || movie.release_date || '').getFullYear()}
          </span>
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
          <button 
            className="hero__button hero__button--play"
            onClick={() => setShowModal(true)}
          >
            <Play fill="currentColor" size={24} />
            Assistir
          </button>
          
          <button 
            className="hero__button hero__button--info"
            onClick={() => setShowModal(true)}
          >
            <Info size={24} />
            Mais informações
          </button>
        </motion.div>
      </div>

      {/* Mute Toggle (apenas se tiver vídeo) */}
      {trailerKey && (
        <button 
          className="hero__mute-btn"
          onClick={() => setIsMuted(!isMuted)}
          aria-label={isMuted ? 'Ativar som' : 'Desativar som'}
        >
          {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
        </button>
      )}

      {/* Modal */}
      {showModal && (
        <Modal 
          movie={movie} 
          onClose={() => setShowModal(false)} 
        />
      )}
    </div>
  );
};

export default Hero;