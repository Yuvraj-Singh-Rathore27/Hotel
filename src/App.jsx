import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import './styles/global.css';

import Navbar      from './components/Navbar';
import Footer      from './components/Footer';
import HomePage    from './pages/HomePage';
import RoomsPage   from './pages/RoomsPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';

// Scroll to top on every route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

// Animated page wrapper
function AnimatedPage({ children }) {
  const { pathname } = useLocation();
  return (
    <div key={pathname} className="page-enter">
      {children}
    </div>
  );
}

function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <AnimatedPage>
        <Routes>
          <Route path="/"        element={<HomePage    />} />
          <Route path="/rooms"   element={<RoomsPage   />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/contact" element={<ContactPage />} />
          {/* 404 fallback */}
          <Route path="*" element={
            <div style={{
              minHeight:      'calc(100vh - 100px)',
              display:        'flex',
              flexDirection:  'column',
              alignItems:     'center',
              justifyContent: 'center',
              paddingTop:     '100px',
              background:     'var(--cream)',
              textAlign:      'center',
            }}>
              <div style={{ fontSize: '80px', marginBottom: '24px' }}>🏨</div>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '80px', fontWeight: 300, color: 'var(--gold)', lineHeight: 1 }}>404</h1>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '28px', color: 'var(--charcoal)', margin: '12px 0 8px' }}>
                Room Not Found
              </p>
              <p style={{ color: 'var(--mist)', fontSize: '15px', marginBottom: '36px' }}>
                The page you're looking for seems to have checked out.
              </p>
              <a href="/" className="btn btn-gold" style={{ textDecoration: 'none' }}>Return Home</a>
            </div>
          } />
        </Routes>
      </AnimatedPage>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}