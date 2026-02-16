import Hero from '../components/Hero/Hero';
import Row from '../components/Row/Row';
import Footer from '../components/Footer/Footer';

const Home = () => {
  return (
    <main className="home">
      <Hero />
      
      <section className="home__rows">
        <Row 
          title="Minha Lista" 
          category="trending" 
          isLargeRow 
        />
        
        <Row 
          title="Em Alta" 
          category="trending" 
        />
        
        <Row 
          title="Originais Netflix" 
          category="netflixOriginals" 
          isLargeRow 
        />
        
        <Row 
          title="Mais Assistidos" 
          category="topRated" 
        />
        
        <Row 
          title="Ação" 
          category="action" 
        />
        
        <Row 
          title="Comédia" 
          category="comedy" 
        />
        
        <Row 
          title="Terror" 
          category="horror" 
        />
        
        <Row 
          title="Romance" 
          category="romance" 
        />
        
        <Row 
          title="Documentários" 
          category="documentaries" 
        />
      </section>
      
      <Footer />
    </main>
  );
};

export default Home;