import axios from 'axios';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = import.meta.env.VITE_TMDB_BASE_URL || 'https://api.themoviedb.org/3';

if (!API_KEY) {
  console.error('VITE_TMDB_API_KEY não configurada!');
}

const api = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
    language: 'pt-BR',
  },
  timeout: 10000,
});

// Interceptor para tratamento de erros
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 429) {
      console.error('Rate limit excedido. Aguarde um momento.');
    }
    return Promise.reject(error);
  }
);

export const requests = {
  // Trending
  fetchTrending: () => api.get('/trending/all/week'),
  
  // Netflix Originals (produções Netflix)
  fetchNetflixOriginals: () => 
    api.get('/discover/tv', { params: { with_networks: 213 } }),
  
  // Top Rated
  fetchTopRated: () => api.get('/movie/top_rated'),
  
  // Por gênero
  fetchActionMovies: () => 
    api.get('/discover/movie', { params: { with_genres: 28 } }),
  
  fetchComedyMovies: () => 
    api.get('/discover/movie', { params: { with_genres: 35 } }),
  
  fetchHorrorMovies: () => 
    api.get('/discover/movie', { params: { with_genres: 27 } }),
  
  fetchRomanceMovies: () => 
    api.get('/discover/movie', { params: { with_genres: 10749 } }),
  
  fetchDocumentaries: () => 
    api.get('/discover/movie', { params: { with_genres: 99 } }),
  
  // Buscar detalhes do filme + vídeos (trailer)
  fetchMovieDetails: (movieId: number, mediaType: 'movie' | 'tv' = 'movie') => 
    api.get(`/${mediaType}/${movieId}`, { 
      params: { append_to_response: 'videos' } 
    }),
  
  // Buscar trailer específico
  fetchVideos: (movieId: number, mediaType: 'movie' | 'tv' = 'movie') => 
    api.get(`/${mediaType}/${movieId}/videos`),
};

export default api;