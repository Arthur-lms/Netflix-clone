import type { Movie, Video } from '../types/movie';
import { GENRE_NAMES } from './constants';

export type MediaType = 'movie' | 'tv';

// O TMDB só informa media_type em alguns endpoints (ex.: trending). Nos outros, séries têm first_air_date.
export const getMediaType = (movie: Pick<Movie, 'media_type' | 'first_air_date'>): MediaType => {
  if (movie.media_type === 'tv') return 'tv';
  if (movie.media_type === 'movie') return 'movie';
  return movie.first_air_date ? 'tv' : 'movie';
};

export const getTitle = (movie: Pick<Movie, 'title' | 'name' | 'original_name'>): string =>
  movie.title || movie.name || movie.original_name || 'Sem título';

// Lê o ano direto do texto "AAAA-MM-DD". Usar new Date(...).getFullYear() mostra o ano ERRADO
// para datas como 2020-01-01 em fusos atrás do UTC (Brasil): vira 2019.
export const getYear = (movie: Pick<Movie, 'release_date' | 'first_air_date'>): string => {
  const date = movie.release_date || movie.first_air_date || '';
  const year = date.slice(0, 4);
  return /^\d{4}$/.test(year) ? year : '';
};

export const truncate = (text: string | undefined, max: number): string => {
  if (!text) return '';
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
};

export const getGenreNames = (ids: number[] | undefined, max = 3): string[] =>
  (ids ?? [])
    .map((id) => GENRE_NAMES[id])
    .filter((name): name is string => Boolean(name))
    .slice(0, max);

export const matchPercent = (vote: number | undefined): number => Math.round((vote || 0) * 10);

// Escolhe o melhor vídeo do YouTube: trailer oficial > trailer > teaser > qualquer um
export const pickTrailer = (videos: Video[] | undefined): string | null => {
  const youtube = (videos ?? []).filter((v) => v.site === 'YouTube');
  const chosen =
    youtube.find((v) => v.type === 'Trailer' && v.official) ??
    youtube.find((v) => v.type === 'Trailer') ??
    youtube.find((v) => v.type === 'Teaser') ??
    youtube[0];
  return chosen?.key ?? null;
};
