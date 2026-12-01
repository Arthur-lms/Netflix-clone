import { useFavoritesStore } from '../store/favoritesStore';

export const useFavorites = () => {
  const {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
    toggleFavorite,
    clearFavorites,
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
