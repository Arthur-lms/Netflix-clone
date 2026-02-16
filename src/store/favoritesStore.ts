import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Movie } from '../types/movie';

interface FavoritesState {
  favorites: Movie[];
  addFavorite: (movie: Movie) => void;
  removeFavorite: (id: number) => void;
  isFavorite: (id: number) => boolean;
  toggleFavorite: (movie: Movie) => void;
  clearFavorites: () => void;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],
      
      addFavorite: (movie) => {
        const { favorites } = get();
        if (!favorites.some((m) => m.id === movie.id)) {
          set({ favorites: [...favorites, movie] });
        }
      },
      
      removeFavorite: (id) => {
        set((state) => ({
          favorites: state.favorites.filter((m) => m.id !== id),
        }));
      },
      
      isFavorite: (id) => {
        return get().favorites.some((m) => m.id === id);
      },
      
      toggleFavorite: (movie) => {
        const { isFavorite, addFavorite, removeFavorite } = get();
        if (isFavorite(movie.id)) {
          removeFavorite(movie.id);
        } else {
          addFavorite(movie);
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