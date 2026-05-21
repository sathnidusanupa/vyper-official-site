import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import Loader from './components/Loader';
import Footer from './components/Footer';

import HomePage from './pages/HomePage';
import TeamPage from './pages/TeamPage';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [loading, setLoading] = useState(true);
  const [visible, setVisible] = useState(false);
  const location = useLocation();

  // When loading finishes, mark as visible after a small delay
  useEffect(() => {
    if (!loading) {
      // Use requestAnimationFrame to ensure DOM is painted first
      requestAnimationFrame(() => {
        setVisible(true);
      });
    }
  }, [loading]);

  useEffect(() => {
    // Scroll to top on route change
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <Cursor />
      {loading ? (
        <Loader onComplete={() => setLoading(false)} />
      ) : (
        <>
          <Navbar />
          <div className={`page-wrapper ${visible ? 'page-visible' : ''}`}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/team" element={<TeamPage />} />
            </Routes>
            <Footer />
          </div>
        </>
      )}
    </>
  );
}

export default App;
