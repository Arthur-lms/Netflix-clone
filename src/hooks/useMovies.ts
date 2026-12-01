import { useState, useEffect, useCallback } from 'react';
import type { AxiosResponse } from 'axios';
import type { Movie, MovieResponse } from '../types/movie';
import { requests } from '../utils/requests';

export type Category =
  | 'trending'
  | 'netflixOriginals'
  | 'topRated'
  | 'action'
  | 'comedy'
  | 'horror'
  | 'romance'
  | 'documentaries'
  | 'topRatedTv'
  | 'popularTv';

const fetchers: Record<Category, () => Promise<AxiosResponse<MovieResponse>>> = {
  trending: requests.fetchTrending,
  netflixOriginals: requests.fetchNetflixOriginals,
  topRated: requests.fetchTopRated,
  action: requests.fetchActionMovies,
  comedy: requests.fetchComedyMovies,
  horror: requests.fetchHorrorMovies,
  romance: requests.fetchRomanceMovies,
  documentaries: requests.fetchDocumentaries,
  topRatedTv: requests.fetchTopRatedTv,
  popularTv: requests.fetchPopularTv,
};

// Cache em memória: Hero + linha de Originais (e as duas linhas de "trending")
// pediam a mesma coisa à API; agora cada categoria é buscada uma vez só.
const cache = new Map<Category, Promise<Movie[]>>();

export const loadCategory = (category: Category): Promise<Movie[]> => {
  let promise = cache.get(category);
  if (!promise) {
    promise = fetchers[category]().then((res) =>
      (res.data.results || []).filter((m) => m.backdrop_path || m.poster_path)
    );
    cache.set(category, promise);
    // falhas não ficam no cache, para o "tentar de novo" funcionar
    promise.catch(() => cache.delete(category));
  }
  return promise;
};

interface UseMoviesReturn {
  movies: Movie[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

// category = null: não busca nada (usado quando a linha recebe os filmes prontos)
export const useMovies = (category: Category | null): UseMoviesReturn => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(category !== null);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (category === null) return;
    let cancelled = false;
    setLoading(true);
    setError(null);

    loadCategory(category)
      .then((result) => {
        if (!cancelled) setMovies(result);
      })
      .catch((err) => {
        console.error('Erro ao buscar filmes:', err);
        if (!cancelled) setError('Não foi possível carregar os filmes. Tente novamente.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [category, attempt]);

  const refetch = useCallback(() => setAttempt((n) => n + 1), []);

  return { movies, loading, error, refetch };
};

export default useMovies;
