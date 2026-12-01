import { describe, it, expect } from 'vitest';
import {
  getMediaType,
  getTitle,
  getYear,
  truncate,
  getGenreNames,
  matchPercent,
  pickTrailer,
} from './format';
import type { Video } from '../types/movie';

const video = (over: Partial<Video>): Video => ({
  id: 'x',
  key: 'k',
  name: 'v',
  site: 'YouTube',
  type: 'Trailer',
  official: false,
  published_at: '',
  ...over,
});

describe('getYear', () => {
  it('lê o ano do texto, sem depender de fuso horário', () => {
    // new Date("2020-01-01").getFullYear() devolve 2019 no Brasil
    expect(getYear({ release_date: '2020-01-01' })).toBe('2020');
    expect(getYear({ first_air_date: '2019-12-31' })).toBe('2019');
  });

  it('devolve vazio quando não há data válida (antes aparecia "NaN")', () => {
    expect(getYear({})).toBe('');
    expect(getYear({ release_date: '' })).toBe('');
    expect(getYear({ release_date: 'abc' })).toBe('');
  });
});

describe('getMediaType', () => {
  it('respeita media_type quando existe', () => {
    expect(getMediaType({ media_type: 'tv' })).toBe('tv');
    expect(getMediaType({ media_type: 'movie', first_air_date: '2020-01-01' })).toBe('movie');
  });

  it('infere série pela first_air_date quando não há media_type', () => {
    expect(getMediaType({ first_air_date: '2020-01-01' })).toBe('tv');
    expect(getMediaType({})).toBe('movie');
  });
});

describe('getTitle', () => {
  it('usa title, depois name, depois original_name', () => {
    expect(getTitle({ title: 'A', name: 'B' })).toBe('A');
    expect(getTitle({ name: 'B' })).toBe('B');
    expect(getTitle({ original_name: 'C' })).toBe('C');
    expect(getTitle({})).toBe('Sem título');
  });
});

describe('truncate', () => {
  it('corta textos longos e não mexe nos curtos', () => {
    expect(truncate('abcdefghij', 5)).toBe('abcd…');
    expect(truncate('abc', 5)).toBe('abc');
    expect(truncate(undefined, 5)).toBe('');
  });
});

describe('getGenreNames', () => {
  it('traduz ids, ignora desconhecidos e respeita o limite', () => {
    expect(getGenreNames([28, 35, 27, 99])).toEqual(['Ação', 'Comédia', 'Terror']);
    expect(getGenreNames([999999, 28])).toEqual(['Ação']);
    expect(getGenreNames(undefined)).toEqual([]);
  });
});

describe('matchPercent', () => {
  it('converte a nota (0 a 10) em porcentagem', () => {
    expect(matchPercent(8.46)).toBe(85);
    expect(matchPercent(undefined)).toBe(0);
  });
});

describe('pickTrailer', () => {
  it('prefere trailer oficial do YouTube', () => {
    const list = [
      video({ key: 'teaser', type: 'Teaser' }),
      video({ key: 'comum' }),
      video({ key: 'oficial', official: true }),
    ];
    expect(pickTrailer(list)).toBe('oficial');
  });

  it('cai para trailer, depois teaser, depois qualquer vídeo do YouTube', () => {
    expect(pickTrailer([video({ key: 'a', type: 'Teaser' }), video({ key: 'b' })])).toBe('b');
    expect(pickTrailer([video({ key: 'a', type: 'Teaser' })])).toBe('a');
    expect(pickTrailer([video({ key: 'z', type: 'Clip' })])).toBe('z');
  });

  it('ignora vídeos de outros sites e lista vazia', () => {
    expect(pickTrailer([video({ site: 'Vimeo' })])).toBeNull();
    expect(pickTrailer([])).toBeNull();
    expect(pickTrailer(undefined)).toBeNull();
  });
});
