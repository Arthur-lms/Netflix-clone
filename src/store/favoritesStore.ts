import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Movie } from '../types/movie';
import { getMediaType } from '../utils/format';

// No TMDB, filmes e séries têm ids independentes: o filme 1399 e a série 1399 são títulos diferentes.
export const favoriteKey = (movie: Pick<Movie, 'id' | 'media_type' | 'first_air_date'>): string =>
  `${getMediaType(movie)}-${movie.id}`;

interface FavoritesState {
  favorites: Movie[];
  addFavorite: (movie: Movie) => void;
  removeFavorite: (movie: Movie) => void;
  isFavorite: (movie: Movie) => boolean;
  toggleFavorite: (movie: Movie) => void;
  clearFavorites: () => void;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],

      addFavorite: (movie) => {
        const key = favoriteKey(movie);
        if (!get().favorites.some((m) => favoriteKey(m) === key)) {
          set({ favorites: [...get().favorites, movie] });
        }
      },

      removeFavorite: (movie) => {
        const key = favoriteKey(movie);
        set((state) => ({
          favorites: state.favorites.filter((m) => favoriteKey(m) !== key),
        }));
      },

      isFavorite: (movie) => {
        const key = favoriteKey(movie);
        return get().favorites.some((m) => favoriteKey(m) === key);
      },

      toggleFavorite: (movie) => {
        if (get().isFavorite(movie)) {
          get().removeFavorite(movie);
        } else {
          get().addFavorite(movie);
        }
      },

      clearFavorites: () => set({ favorites: [] }),
    }),
    {
      name: 'netflix-favorites-storage',
      version: 1,
    }
  )
);
