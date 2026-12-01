import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Browse from './pages/Browse'
import Search from './pages/Search'
import Favorites from './pages/Favorites'
import NotFound from './pages/NotFound'
import Navbar from './components/Navbar/Navbar'
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary'
import MissingApiKey from './components/MissingApiKey/MissingApiKey'
import { hasApiKey } from './utils/requests'
import './App.css'

function App() {
  // sem chave do TMDB nada carrega: melhor explicar do que mostrar a tela em branco
  if (!hasApiKey) return <MissingApiKey />

  return (
    <ErrorBoundary>
      <div className="app">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/series" element={<Browse kind="series" />} />
          <Route path="/movies" element={<Browse kind="movies" />} />
          <Route path="/search" element={<Search />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </ErrorBoundary>
  )
}

export default App
