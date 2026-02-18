import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 70);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setMenuOpen(false); }, [location]);

  const navLinks = [
    { path: '/',         label: 'Home'    },
    { path: '/rooms',    label: 'Rooms'   },
    { path: '/gallery',  label: 'Gallery' },
    { path: '/contact',  label: 'Contact' },
  ];

  const solidBg = !isHome || scrolled;

  return (
    <>
      <nav style={{
        position:       'fixed',
        top:            0,
        left:           0,
        right:          0,
        zIndex:         1000,
        padding:        scrolled ? '14px 60px' : '28px 60px',
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'space-between',
        background:     solidBg ? 'rgba(248,244,238,0.97)' : 'transparent',
        backdropFilter: solidBg ? 'blur(14px)'             : 'none',
        borderBottom:   solidBg ? '1px solid var(--beige-dark)' : 'none',
        transition:     'all 0.45s cubic-bezier(0.16,1,0.3,1)',
        animation:      'navSlide 0.55s ease both',
      }}>
        {/* Logo */}
        <Link to="/" style={{
          fontFamily:     'var(--font-display)',
          fontSize:       '22px',
          fontWeight:     300,
          letterSpacing:  '5px',
          color:          solidBg ? 'var(--charcoal)' : 'var(--white)',
          textDecoration: 'none',
          textTransform:  'uppercase',
          transition:     'color 0.4s',
        }}>
          Elara
        </Link>

        {/* Desktop nav */}
        <div className="hide-mobile" style={{ display: 'flex', alignItems: 'center', gap: '44px' }}>
          {navLinks.map(({ path, label }) => {
            const active = location.pathname === path;
            return (
              <Link key={path} to={path} style={{
                fontFamily:     'var(--font-body)',
                fontSize:       '11px',
                letterSpacing:  '2.5px',
                textTransform:  'uppercase',
                textDecoration: 'none',
                color:          solidBg
                  ? (active ? 'var(--gold)' : 'var(--charcoal)')
                  : (active ? 'var(--gold-light)' : 'rgba(255,255,255,0.85)'),
                fontWeight:     active ? 500 : 300,
                position:       'relative',
                paddingBottom:  '4px',
                transition:     'color 0.3s',
              }}>
                {label}
                {/* Active underline */}
                <span style={{
                  position:        'absolute',
                  bottom:          0,
                  left:            0,
                  right:           0,
                  height:          '1px',
                  background:      'var(--gold)',
                  transformOrigin: 'left',
                  transform:       active ? 'scaleX(1)' : 'scaleX(0)',
                  transition:      'transform 0.35s ease',
                }} />
              </Link>
            );
          })}

          <Link to="/contact" className="btn btn-gold" style={{ textDecoration: 'none', padding: '10px 24px' }}>
            Book Now
          </Link>
        </div>

        {/* Hamburger */}
        <button
          className="hide-tablet"
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Menu"
          style={{
            background: 'none',
            border:     'none',
            cursor:     'pointer',
            padding:    '6px',
            display:    'flex',
            flexDirection: 'column',
            gap:        '6px',
          }}
        >
          {[0,1,2].map(i => (
            <span key={i} style={{
              display:    'block',
              width:      '26px',
              height:     '1px',
              background: solidBg ? 'var(--charcoal)' : 'var(--white)',
              transition: 'all 0.35s ease',
              transform:
                menuOpen && i === 0 ? 'rotate(45deg) translate(5px, 5px)' :
                menuOpen && i === 2 ? 'rotate(-45deg) translate(5px, -5px)' : 'none',
              opacity: menuOpen && i === 1 ? 0 : 1,
            }} />
          ))}
        </button>
      </nav>

      {/* Mobile fullscreen menu */}
      <div style={{
        position:   'fixed',
        inset:      0,
        zIndex:     999,
        background: 'var(--charcoal)',
        display:    'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap:        '48px',
        transform:  menuOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.55s cubic-bezier(0.16,1,0.3,1)',
      }}>
        {navLinks.map(({ path, label }) => (
          <Link key={path} to={path} style={{
            fontFamily:     'var(--font-display)',
            fontSize:       '44px',
            fontWeight:     300,
            letterSpacing:  '4px',
            color:          location.pathname === path ? 'var(--gold)' : 'var(--white)',
            textDecoration: 'none',
            transition:     'color 0.3s',
          }}>
            {label}
          </Link>
        ))}
        <Link to="/contact" className="btn btn-gold" style={{ textDecoration: 'none', marginTop: '16px' }}>
          Reserve a Room
        </Link>
      </div>
    </>
  );
}