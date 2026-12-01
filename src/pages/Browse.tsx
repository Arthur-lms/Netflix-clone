import Row from '../components/Row/Row';
import Footer from '../components/Footer/Footer';
import type { Category } from '../hooks/useMovies';
import './browse.css';

interface BrowseProps {
  kind: 'series' | 'movies';
}

interface RowConfig {
  title: string;
  category: Category;
  large?: boolean;
}

const SECTIONS: Record<BrowseProps['kind'], { title: string; rows: RowConfig[] }> = {
  series: {
    title: 'Séries',
    rows: [
      { title: 'Originais Netflix', category: 'netflixOriginals', large: true },
      { title: 'Séries populares', category: 'popularTv' },
      { title: 'Séries mais bem avaliadas', category: 'topRatedTv' },
    ],
  },
  movies: {
    title: 'Filmes',
    rows: [
      { title: 'Mais bem avaliados', category: 'topRated', large: true },
      { title: 'Ação', category: 'action' },
      { title: 'Comédia', category: 'comedy' },
      { title: 'Terror', category: 'horror' },
      { title: 'Romance', category: 'romance' },
      { title: 'Documentários', category: 'documentaries' },
    ],
  },
};

const Browse = ({ kind }: BrowseProps) => {
  const section = SECTIONS[kind];

  return (
    <main className="browse">
      <h1 className="browse__title">{section.title}</h1>
      {section.rows.map((row) => (
        <Row key={row.category} title={row.title} category={row.category} isLargeRow={row.large} />
      ))}
      <Footer />
    </main>
  );
};

export default Browse;
