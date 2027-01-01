import React, { useState, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';
import ProductDetail from './pages/ProductDetail';
import { deckShades, isColorDark } from './utils/shadesData';
import './App.css';

const INITIAL_SHADE = {
  ...deckShades[0],
  dark: isColorDark(deckShades[0].hex),
};

function App() {
  const [activeShade, setActiveShade] = useState(INITIAL_SHADE);
  const [recentShades, setRecentShades] = useState(() =>
    deckShades.slice(0, 5).map((s) => ({ ...s, dark: isColorDark(s.hex) }))
  );

  const handleSelectShade = useCallback((shade) => {
    const normalized = {
      ...shade,
      dark: typeof shade.dark === 'boolean' ? shade.dark : isColorDark(shade.hex),
    };
    setActiveShade(normalized);
    setRecentShades((prev) => {
      const filtered = prev.filter((item) => item.hex.toLowerCase() !== normalized.hex.toLowerCase());
      return [normalized, ...filtered].slice(0, 5);
    });
  }, []);

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-white text-zinc-900">
        <Header activeShade={activeShade} />
        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  activeShade={activeShade}
                  recentShades={recentShades}
                  onSelectShade={handleSelectShade}
                />
              }
            />
            <Route
              path="/category/:type"
              element={<CategoryPage activeShade={activeShade} />}
            />
            <Route
              path="/product/:id"
              element={<ProductDetail activeShade={activeShade} />}
            />
          </Routes>
        </main>
        <Footer activeShade={activeShade} />
      </div>
    </Router>
  );
}

export default App;
