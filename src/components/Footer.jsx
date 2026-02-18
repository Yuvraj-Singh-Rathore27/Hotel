import { Link } from 'react-router-dom';

const SOCIAL = [
  {
    name: 'Instagram',
    path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z',
  },
  {
    name: 'Facebook',
    path: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
  },
  {
    name: 'Twitter',
    path: 'M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z',
  },
  {
    name: 'Pinterest',
    path: 'M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z',
  },
];

export default function Footer() {
  return (
    <footer style={{ background: 'var(--charcoal)', color: 'var(--white)', padding: '90px 60px 44px' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>

        {/* Top grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '60px',
          marginBottom: '72px',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          paddingBottom: '72px',
        }}>

          {/* Brand column */}
          <div style={{ gridColumn: 'span 1' }}>
            <div style={{
              fontFamily:  'var(--font-display)',
              fontSize:    '34px',
              fontWeight:  300,
              letterSpacing: '6px',
              marginBottom: '18px',
              color: 'var(--white)',
            }}>
              ELARA
            </div>
            <div style={{ width: '48px', height: '1px', background: 'var(--gold)', marginBottom: '20px' }} />
            <p style={{ color: 'var(--mist)', fontSize: '14px', lineHeight: 1.9, fontWeight: 300, maxWidth: '260px' }}>
              Where every detail is a testament to craft, and every moment a memory worth keeping.
            </p>
            {/* Social Icons */}
            <div style={{ display: 'flex', gap: '12px', marginTop: '28px' }}>
              {SOCIAL.map(({ name, path }) => (
                <a key={name} href="#" title={name} style={{
                  width:  '38px',
                  height: '38px',
                  borderRadius: '50%',
                  border: '1px solid rgba(255,255,255,0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'var(--transition)',
                  textDecoration: 'none',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'var(--gold)';
                  e.currentTarget.style.border = '1px solid var(--gold)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.border = '1px solid rgba(255,255,255,0.12)';
                }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                    <path d={path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Navigate */}
          <div>
            <p className="section-label" style={{ marginBottom: '24px' }}>Navigate</p>
            {[['/', 'Home'], ['/rooms', 'Rooms & Suites'], ['/gallery', 'Photo Gallery'], ['/contact', 'Contact Us']].map(([path, label]) => (
              <div key={path} style={{ marginBottom: '14px' }}>
                <Link to={path} style={{
                  color: 'var(--mist)',
                  textDecoration: 'none',
                  fontSize: '14px',
                  fontWeight: 300,
                  transition: 'color 0.3s',
                }}
                onMouseEnter={e => e.target.style.color = 'var(--gold)'}
                onMouseLeave={e => e.target.style.color = 'var(--mist)'}
                >
                  {label}
                </Link>
              </div>
            ))}
          </div>

          {/* Services */}
          <div>
            <p className="section-label" style={{ marginBottom: '24px' }}>Services</p>
            {['Fine Dining', 'Rooftop Infinity Pool', 'The Elara Spa', 'Private Concierge', 'Helicopter Transfers', 'Event Spaces'].map(s => (
              <div key={s} style={{ marginBottom: '14px' }}>
                <span style={{ color: 'var(--mist)', fontSize: '14px', fontWeight: 300 }}>{s}</span>
              </div>
            ))}
          </div>

          {/* Contact */}
          <div>
            <p className="section-label" style={{ marginBottom: '24px' }}>Contact</p>
            {[
              { icon: '📍', text: '24 Riviera Boulevard\nMonte Sereno, CA 95030' },
              { icon: '📞', text: '+1 (800) 452-7700' },
              { icon: '✉',  text: 'stay@elarahotel.com' },
              { icon: '🕐', text: 'Check-in: 3:00 PM\nCheck-out: 12:00 PM' },
            ].map(({ icon, text }) => (
              <div key={icon} style={{ display: 'flex', gap: '14px', marginBottom: '20px' }}>
                <span style={{ flexShrink: 0, marginTop: '2px', fontSize: '16px' }}>{icon}</span>
                <span style={{ color: 'var(--mist)', fontSize: '14px', fontWeight: 300, lineHeight: 1.7, whiteSpace: 'pre-line' }}>{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <p style={{ color: 'rgba(154,149,144,0.6)', fontSize: '12px', letterSpacing: '1px' }}>
            © 2025 Elara Hotel & Spa. All rights reserved.
          </p>
          <p style={{ color: 'rgba(154,149,144,0.6)', fontSize: '12px', letterSpacing: '1px' }}>
            Privacy Policy · Terms of Service
          </p>
        </div>
      </div>
    </footer>
  );
}