import { useState, useEffect, useCallback } from 'react';
import type { Movie, MovieResponse } from '../types/movie';
import { requests } from '../utils/requests';

interface UseMoviesReturn {
  movies: Movie[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export const useMovies = (category: string): UseMoviesReturn => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMovies = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      let response;
      
      switch (category) {
        case 'trending':
          response = await requests.fetchTrending();
          break;
        case 'netflixOriginals':
          response = await requests.fetchNetflixOriginals();
          break;
        case 'topRated':
          response = await requests.fetchTopRated();
          break;
        case 'action':
          response = await requests.fetchActionMovies();
          break;
        case 'comedy':
          response = await requests.fetchComedyMovies();
          break;
        case 'horror':
          response = await requests.fetchHorrorMovies();
          break;
        case 'romance':
          response = await requests.fetchRomanceMovies();
          break;
        case 'documentaries':
          response = await requests.fetchDocumentaries();
          break;
        default:
          response = await requests.fetchTrending();
      }
      
      // TMDB retorna { data: { results: [...] } }
      const results = (response.data as MovieResponse).results || [];
      
      // Filtrar apenas itens com imagem
      const validMovies = results.filter(
        (movie) => movie.backdrop_path || movie.poster_path
      );
      
      setMovies(validMovies);
    } catch (err) {
      console.error('Erro ao buscar filmes:', err);
      setError('Não foi possível carregar os filmes. Tente novamente.');
    } finally {
      setLoading(false);
    }
  }, [category]);

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  return { movies, loading, error, refetch: fetchMovies };
};

export default useMovies;