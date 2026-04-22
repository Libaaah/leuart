import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Gallery } from './pages/Gallery';
import { Landing } from './pages/Landing';
import ScrollToTop from './components/ScrollToTop';

const RouteGuard: React.FC<{ hasEntered: boolean; children: React.ReactNode }> = ({ hasEntered, children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // If the site is refreshed, hasEntered resets to false.
    // If we are anywhere except the Landing page, we force redirect back to Landing.
    if (!hasEntered && location.pathname !== '/') {
      navigate('/', { replace: true });
    }
  }, [hasEntered, location.pathname, navigate]);

  return <>{children}</>;
};

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isLanding = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col font-sans bg-leuart-dark transition-colors duration-1000">
      {!isLanding && <Navbar />}
      <main className="flex-grow">
        {children}
      </main>
      {!isLanding && <Footer />}
    </div>
  );
};

const App: React.FC = () => {

  const [hasEntered, setHasEntered] = useState(true);


return (
    <Router>
      <ScrollToTop />
      <RouteGuard hasEntered={hasEntered}>
        <Layout>
          <Routes>
            <Route path="/" element={<Landing onEnter={() => setHasEntered(true)} />} />
            <Route path="/home" element={<Home />} />
            <Route path="/gallery" element={<Gallery />} />
          </Routes>
        </Layout>
      </RouteGuard>
    </Router>
  );

};

export default App;