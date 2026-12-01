import Hero from '../components/Hero/Hero';
import Row from '../components/Row/Row';
import Footer from '../components/Footer/Footer';
import { useFavorites } from '../hooks/useFavorites';

const Home = () => {
  const { favorites } = useFavorites();

  return (
    <main className="home">
      <Hero />

      <section className="home__rows">
        {/* antes esta linha se chamava "Minha Lista" mas mostrava os títulos em alta */}
        {favorites.length > 0 && <Row title="Minha Lista" movies={favorites} isLargeRow />}

        <Row title="Em Alta" category="trending" />
        <Row title="Originais Netflix" category="netflixOriginals" isLargeRow />
        <Row title="Mais Assistidos" category="topRated" />
        <Row title="Ação" category="action" />
        <Row title="Comédia" category="comedy" />
        <Row title="Terror" category="horror" />
        <Row title="Romance" category="romance" />
        <Row title="Documentários" category="documentaries" />
      </section>

      <Footer />
    </main>
  );
};

export default Home;
