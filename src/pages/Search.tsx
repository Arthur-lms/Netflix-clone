import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search as SearchIcon } from 'lucide-react';
import Thumbnail from '../components/Thumbnail/Thumbnail';
import Footer from '../components/Footer/Footer';
import { requests } from '../utils/requests';
import { favoriteKey } from '../store/favoritesStore';
import type { Movie } from '../types/movie';
import './search.css';

type Status = 'idle' | 'loading' | 'done' | 'error';

const Search = () => {
  const [params] = useSearchParams();
  const query = (params.get('q') ?? '').trim();
  const [results, setResults] = useState<Movie[]>([]);
  const [status, setStatus] = useState<Status>('idle');

  useEffect(() => {
    if (!query) {
      setResults([]);
      setStatus('idle');
      return;
    }

    let cancelled = false;
    setStatus('loading');

    requests
      .fetchSearch(query)
      .then((res) => {
        if (cancelled) return;
        // a busca também devolve pessoas: ficam só filmes e séries com imagem
        setResults(
          res.data.results.filter(
            (m) =>
              (m.media_type === 'movie' || m.media_type === 'tv') &&
              (m.poster_path || m.backdrop_path)
          )
        );
        setStatus('done');
      })
      .catch(() => {
        if (!cancelled) setStatus('error');
      });

    return () => {
      cancelled = true;
    };
  }, [query]);

  return (
    <main className="search">
      <div className="search__header">
        <h1 className="search__title">
          <SearchIcon size={28} />
          {query ? `Resultados para “${query}”` : 'Buscar'}
        </h1>
      </div>

      {status === 'idle' && (
        <p className="search__message">Use a lupa no topo para buscar filmes e séries.</p>
      )}
      {status === 'loading' && <p className="search__message">Buscando…</p>}
      {status === 'error' && (
        <p className="search__message">Não foi possível buscar agora. Tente novamente.</p>
      )}
      {status === 'done' && results.length === 0 && (
        <p className="search__message">Nenhum resultado para “{query}”.</p>
      )}

      {results.length > 0 && (
        <div className="search__grid">
          {results.map((movie) => (
            <Thumbnail key={favoriteKey(movie)} movie={movie} isLarge />
          ))}
        </div>
      )}

      <Footer />
    </main>
  );
};

export default Search;
