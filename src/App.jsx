import { Suspense, useEffect } from 'react';
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation, useParams } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Games from './pages/Games';
import MyProgress from './pages/MyProgress';
import About from './pages/About';
import NotFound from './pages/NotFound';
import { SoundProvider } from './hooks/useSound';
import { ProgressProvider } from './hooks/useGameProgress';
import { getGameById } from './games/registry';

/** Every page change starts at the top (except in-page #anchors). */
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

/** Standard website chrome: header, main content and footer. */
function SiteLayout() {
  return (
    <div className="app-shell">
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main" className="site-main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function GameLoading() {
  return (
    <div className="game-loading" role="status" aria-live="polite">
      <span className="game-loading__spinner" aria-hidden="true" />
      <span>Getting the adventure ready…</span>
    </div>
  );
}

/**
 * Loads any playable game straight from the registry.
 * Adding a new game never requires touching this file.
 */
function GameRoute() {
  const { gameId } = useParams();
  const game = getGameById(gameId);

  if (!game || game.status !== 'available' || !game.Component) {
    return <Navigate to="/games" replace />;
  }

  const GameComponent = game.Component;
  return (
    <Suspense fallback={<GameLoading />}>
      <GameComponent />
    </Suspense>
  );
}

export default function App() {
  return (
    <SoundProvider>
      <ProgressProvider>
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <ScrollToTop />
          <Routes>
            <Route element={<SiteLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/games" element={<Games />} />
              <Route path="/progress" element={<MyProgress />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<NotFound />} />
            </Route>
            <Route path="/games/:gameId" element={<GameRoute />} />
          </Routes>
        </BrowserRouter>
      </ProgressProvider>
    </SoundProvider>
  );
}
