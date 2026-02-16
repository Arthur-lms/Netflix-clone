export const TMDB_IMAGE_URL = import.meta.env.VITE_TMDB_IMAGE_URL || 'https://image.tmdb.org/t/p';

export const IMAGE_SIZES = {
  small: 'w300',
  medium: 'w500',
  large: 'w780',
  original: 'original',
} as const;

export const API_ENDPOINTS = {
  trending: '/trending/all/week',
  netflixOriginals: '/discover/tv',
  topRated: '/movie/top_rated',
  action: '/discover/movie',
  comedy: '/discover/movie',
  horror: '/discover/movie',
  romance: '/discover/movie',
  documentaries: '/discover/movie',
} as const;

export const GENRE_IDS = {
  action: 28,
  comedy: 35,
  horror: 27,
  romance: 10749,
  documentaries: 99,
} as const;