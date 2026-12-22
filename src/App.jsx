import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import { FavoritesProvider } from './context/FavoritesContext';
import Home from './pages/Home';
import { ThemeProvider } from './context/ThemeContext';
import { useKonamiCode } from './hooks/useKonamiCode';
import BSOD from './components/ui/BSOD';
import TerminalOverlay from './components/ui/TerminalOverlay';

// Only the home page ships up front; the 3D museum alone pulls in three.js.
const Library = lazy(() => import('./pages/Library'));
const OSDetail = lazy(() => import('./pages/OSDetail'));
const Timeline = lazy(() => import('./pages/Timeline'));
const Compare = lazy(() => import('./pages/Compare'));
const Gallery = lazy(() => import('./pages/Gallery'));
const SoundGallery = lazy(() => import('./pages/SoundGallery'));
const Museum = lazy(() => import('./pages/MuseumMode'));
const Museum3D = lazy(() => import('./pages/Museum3D'));
const About = lazy(() => import('./pages/About'));
const Favorites = lazy(() => import('./pages/Favorites'));
const EasterEggs = lazy(() => import('./pages/EasterEggs'));

function App() {
  const { success, dosSuccess, reset, resetDos } = useKonamiCode();

  return (
    <ThemeProvider>
      <FavoritesProvider>
        <Router>
          {success && <BSOD onClose={reset} />}
          {dosSuccess && <TerminalOverlay onClose={resetDos} />}
          <Layout>
          <Suspense fallback={null}>
          <Routes>
            <Route path="/"          element={<Home />} />
            <Route path="/timeline"  element={<Timeline />} />
            <Route path="/library"   element={<Library />} />
            <Route path="/os/:id"    element={<OSDetail />} />
            <Route path="/compare"   element={<Compare />} />
            <Route path="/gallery"   element={<Gallery />} />
            <Route path="/sounds"    element={<SoundGallery />} />
            <Route path="/museum"    element={<Museum />} />
            <Route path="/museum3d"  element={<Museum3D />} />
            <Route path="/about"     element={<About />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/easter-eggs" element={<EasterEggs />} />
          </Routes>
          </Suspense>
        </Layout>
      </Router>
    </FavoritesProvider>
  </ThemeProvider>
  );
}

export default App;
