export const TMDB_IMAGE_URL = import.meta.env.VITE_TMDB_IMAGE_URL || 'https://image.tmdb.org/t/p';

export const IMAGE_SIZES = {
  small: 'w300',
  medium: 'w500',
  large: 'w780',
  original: 'original',
} as const;

export const GENRE_IDS = {
  action: 28,
  comedy: 35,
  horror: 27,
  romance: 10749,
  documentaries: 99,
} as const;

// id da Netflix como "network" no TMDB (usado para listar os Originais)
export const NETFLIX_NETWORK_ID = 213;

// Nomes dos gêneros do TMDB (filmes e séries) em português
export const GENRE_NAMES: Record<number, string> = {
  28: 'Ação', 12: 'Aventura', 16: 'Animação', 35: 'Comédia', 80: 'Crime',
  99: 'Documentário', 18: 'Drama', 10751: 'Família', 14: 'Fantasia', 36: 'História',
  27: 'Terror', 10402: 'Música', 9648: 'Mistério', 10749: 'Romance',
  878: 'Ficção científica', 10770: 'Cinema TV', 53: 'Suspense', 10752: 'Guerra',
  37: 'Faroeste', 10759: 'Ação e aventura', 10762: 'Infantil', 10763: 'Notícias',
  10764: 'Reality', 10765: 'Sci-Fi e fantasia', 10766: 'Novela', 10767: 'Talk show',
  10768: 'Guerra e política',
};

// Imagem usada quando o título não tem pôster/backdrop. É um data URI, então nunca falha ao carregar.
export const PLACEHOLDER_IMAGE =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="500" height="281" viewBox="0 0 500 281">' +
      '<rect width="500" height="281" fill="#1f1f1f"/>' +
      '<text x="250" y="148" fill="#808080" font-family="sans-serif" font-size="22" text-anchor="middle">Sem imagem</text>' +
      '</svg>'
  );

export const imageUrl = (
  path: string | null | undefined,
  size: keyof typeof IMAGE_SIZES
): string => (path ? `${TMDB_IMAGE_URL}/${IMAGE_SIZES[size]}${path}` : PLACEHOLDER_IMAGE);
