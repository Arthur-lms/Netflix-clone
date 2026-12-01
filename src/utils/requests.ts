import axios from 'axios';
import type { MovieDetails, MovieResponse } from '../types/movie';
import { GENRE_IDS, NETFLIX_NETWORK_ID } from './constants';
import type { MediaType } from './format';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = import.meta.env.VITE_TMDB_BASE_URL || 'https://api.themoviedb.org/3';

export const hasApiKey = Boolean(API_KEY);

const api = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
    language: 'pt-BR',
  },
  timeout: 10000,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 429) {
      console.error('Rate limit excedido. Aguarde um momento.');
    }
    return Promise.reject(error);
  }
);

const discoverMovies = (genreId: number) =>
  api.get<MovieResponse>('/discover/movie', { params: { with_genres: genreId } });

export const requests = {
  fetchTrending: () => api.get<MovieResponse>('/trending/all/week'),

  // produções da Netflix (séries)
  fetchNetflixOriginals: () =>
    api.get<MovieResponse>('/discover/tv', { params: { with_networks: NETFLIX_NETWORK_ID } }),

  fetchTopRated: () => api.get<MovieResponse>('/movie/top_rated'),
  fetchTopRatedTv: () => api.get<MovieResponse>('/tv/top_rated'),
  fetchPopularTv: () => api.get<MovieResponse>('/tv/popular'),

  fetchActionMovies: () => discoverMovies(GENRE_IDS.action),
  fetchComedyMovies: () => discoverMovies(GENRE_IDS.comedy),
  fetchHorrorMovies: () => discoverMovies(GENRE_IDS.horror),
  fetchRomanceMovies: () => discoverMovies(GENRE_IDS.romance),
  fetchDocumentaries: () => discoverMovies(GENRE_IDS.documentaries),

  fetchSearch: (query: string, page = 1) =>
    api.get<MovieResponse>('/search/multi', { params: { query, page, include_adult: false } }),

  // detalhes + trailers + elenco em UMA chamada.
  // include_video_language: sem isso, só vêm vídeos em pt-BR (quase sempre nenhum).
  fetchMovieDetails: (id: number, mediaType: MediaType = 'movie') =>
    api.get<MovieDetails>(`/${mediaType}/${id}`, {
      params: { append_to_response: 'videos,credits', include_video_language: 'pt,en,null' },
    }),
};

export default api;
