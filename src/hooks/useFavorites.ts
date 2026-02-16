import { useFavoritesStore } from '../store/favoritesStore';
import type { Movie } from '../types/movie';

export const useFavorites = () => {
  const { 
    favorites, 
    addFavorite, 
    removeFavorite, 
    isFavorite, 
    toggleFavorite,
    clearFavorites 
  } = useFavoritesStore();

  return {
    favorites,
    favoritesCount: favorites.length,
    addFavorite,
    removeFavorite,
    isFavorite,
    toggleFavorite,
    clearFavorites,
  };
};

export default useFavorites;