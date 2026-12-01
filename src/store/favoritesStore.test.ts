import { describe, it, expect, beforeEach } from 'vitest';
import { useFavoritesStore, favoriteKey } from './favoritesStore';
import type { Movie } from '../types/movie';

const base = { overview: '', poster_path: null, backdrop_path: null, vote_average: 7, genre_ids: [] };
const movie = (id: number): Movie => ({ ...base, id, title: `Filme ${id}`, media_type: 'movie' });
const show = (id: number): Movie => ({ ...base, id, name: `Série ${id}`, first_air_date: '2020-01-01' });

describe('favoritesStore', () => {
  beforeEach(() => {
    useFavoritesStore.setState({ favorites: [] });
  });

  it('adiciona, não duplica e remove', () => {
    const { addFavorite, removeFavorite } = useFavoritesStore.getState();
    addFavorite(movie(1));
    addFavorite(movie(1));
    expect(useFavoritesStore.getState().favorites).toHaveLength(1);

    removeFavorite(movie(1));
    expect(useFavoritesStore.getState().favorites).toHaveLength(0);
  });

  it('toggle alterna entre favoritar e desfavoritar', () => {
    const { toggleFavorite } = useFavoritesStore.getState();
    toggleFavorite(movie(7));
    expect(useFavoritesStore.getState().isFavorite(movie(7))).toBe(true);
    toggleFavorite(movie(7));
    expect(useFavoritesStore.getState().isFavorite(movie(7))).toBe(false);
  });

  it('filme e série com o mesmo id são títulos diferentes (antes colidiam)', () => {
    const { addFavorite } = useFavoritesStore.getState();
    addFavorite(movie(1399));

    const state = useFavoritesStore.getState();
    expect(state.isFavorite(movie(1399))).toBe(true);
    expect(state.isFavorite(show(1399))).toBe(false);

    addFavorite(show(1399));
    expect(useFavoritesStore.getState().favorites).toHaveLength(2);
    expect(favoriteKey(movie(1399))).not.toBe(favoriteKey(show(1399)));
  });

  it('clearFavorites esvazia a lista', () => {
    useFavoritesStore.getState().addFavorite(movie(1));
    useFavoritesStore.getState().clearFavorites();
    expect(useFavoritesStore.getState().favorites).toEqual([]);
  });
});
