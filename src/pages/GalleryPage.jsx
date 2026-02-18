import { useState, useCallback, useEffect } from 'react';
import Reveal from '../components/Reveal';

const GALLERY = [
  {
    id: 1, cat: 'Rooms', label: 'Marble Bath Suite',
    desc: 'A sanctuary of white Carrara marble and warm candlelight.',
    wide: true,
    img: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&q=75',
  },
  {
    id: 2, cat: 'Views', label: 'Pacific Sunrise',
    desc: 'Every morning begins with the Pacific horizon.',
    wide: false,
    img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&q=80',
    thumb: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&q=75',
  },
  {
    id: 3, cat: 'Dining', label: 'La Mer Restaurant',
    desc: 'Three Michelin stars, one unforgettable table.',
    wide: false,
    img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80',
    thumb: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500&q=75',
  },
  {
    id: 4, cat: 'Wellness', label: 'The Elara Spa',
    desc: 'Ancient therapies in a modern sanctuary of calm.',
    wide: false,
    img: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=900&q=80',
    thumb: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=500&q=75',
  },
  {
    id: 5, cat: 'Amenities', label: 'Rooftop Infinity Pool',
    desc: 'Suspended above the coast, merging with the sea.',
    wide: true,
    img: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=75',
  },
  {
    id: 6, cat: 'Rooms', label: 'Presidential Suite',
    desc: 'The pinnacle of Elara — 2,400 sq ft of pure luxury.',
    wide: false,
    img: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=900&q=80',
    thumb: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&q=75',
  },
  {
    id: 7, cat: 'Grounds', label: 'Garden Courtyard',
    desc: 'Jasmine and olive trees frame our hidden courtyard.',
    wide: false,
    img: 'https://images.unsplash.com/photo-1585543805890-6051f7829f98?w=900&q=80',
    thumb: 'https://images.unsplash.com/photo-1585543805890-6051f7829f98?w=500&q=75',
  },
  {
    id: 8, cat: 'Dining', label: 'Wine Cellar',
    desc: "Over 4,000 labels from the world's finest estates.",
    wide: false,
    img: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=900&q=80',
    thumb: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=500&q=75',
  },
  {
    id: 9, cat: 'Amenities', label: 'Grand Ballroom',
    desc: 'Chandelier light on polished marble — moments made here.',
    wide: true,
    img: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600&q=75',
  },
  {
    id: 10, cat: 'Wellness', label: 'Fitness Pavilion',
    desc: 'State-of-the-art equipment with an ocean backdrop.',
    wide: false,
    img: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=900&q=80',
    thumb: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=500&q=75',
  },
  {
    id: 11, cat: 'Dining', label: 'Morning Atelier',
    desc: 'Artisan pastries and single-origin coffee at dawn.',
    wide: false,
    img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=80',
    thumb: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&q=75',
  },
  {
    id: 12, cat: 'Views', label: 'Rooftop at Dusk',
    desc: 'The California coast turns gold every evening.',
    wide: false,
    img: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=900&q=80',
    thumb: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=500&q=75',
  },
  {
    id: 13, cat: 'Rooms', label: 'Pacific View Suite',
    desc: 'Wake to an unobstructed canvas of Pacific blue.',
    wide: false,
    img: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=900&q=80',
    thumb: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=500&q=75',
  },
  {
    id: 14, cat: 'Grounds', label: 'Jasmine Walk',
    desc: 'A winding path through fragrant blooms and sculpture.',
    wide: true,
    img: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&q=75',
  },
  {
    id: 15, cat: 'Amenities', label: 'Candlelit Lounge',
    desc: 'Where stories are shared over handcrafted cocktails.',
    wide: false,
    img: 'https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=900&q=80',
    thumb: 'https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=500&q=75',
  },
];

const CATS = ['All', 'Rooms', 'Dining', 'Wellness', 'Views', 'Amenities', 'Grounds'];

function LazyImage({ src, alt }) {
  const [loaded, setLoaded] = useState(false);
  const [error,  setError]  = useState(false);
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {!loaded && !error && (
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(90deg, #e0d8cc 25%, #ede6d8 50%, #e0d8cc 75%)',
          backgroundSize: '200% 100%',
          animation: 'shimmer 1.6s infinite linear',
        }} />
      )}
      <img
        src={src} alt={alt}
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
        style={{
          width: '100%', height: '100%', objectFit: 'cover', display: 'block',
          opacity: loaded ? 1 : 0, transition: 'opacity 0.55s ease',
        }}
      />
      {error && (
        <div style={{
          position: 'absolute', inset: 0,
          background: 'var(--beige)',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          color: 'var(--mist)', fontSize: '13px',
        }}>
          <span style={{ fontSize: '36px', marginBottom: '8px' }}>🏨</span>
          {alt}
        </div>
      )}
    </div>
  );
}

function GalleryCard({ item, index, onClick }) {
  const [hovered, setHovered] = useState(false);
  return (
    <Reveal delay={index * 0.05} style={{ gridColumn: item.wide ? 'span 2' : 'span 1' }}>
      <div
        onClick={() => onClick(item)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          aspectRatio: item.wide ? '2/1' : '3/4',
          cursor: 'pointer', position: 'relative',
          overflow: 'hidden', background: 'var(--beige)',
        }}
      >
        {/* Image zoom on hover */}
        <div style={{
          position: 'absolute', inset: 0,
          transform: hovered ? 'scale(1.08)' : 'scale(1)',
          transition: 'transform 0.7s cubic-bezier(0.16,1,0.3,1)',
        }}>
          <LazyImage src={item.thumb} alt={item.label} />
        </div>

        {/* Gradient overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(10,8,3,0.82) 0%, rgba(10,8,3,0.08) 50%, transparent 100%)',
          opacity: hovered ? 1 : 0.5,
          transition: 'opacity 0.4s ease',
        }} />

        {/* Category chip */}
        <span style={{
          position: 'absolute', top: '16px', left: '16px',
          padding: '5px 14px',
          background: hovered ? 'var(--gold)' : 'rgba(10,8,3,0.55)',
          backdropFilter: 'blur(6px)',
          color: 'var(--white)', fontSize: '9px',
          letterSpacing: '2.5px', textTransform: 'uppercase',
          fontFamily: 'var(--font-body)',
          transition: 'background 0.35s ease',
        }}>{item.cat}</span>

        {/* Expand icon */}
        <div style={{
          position: 'absolute', top: '14px', right: '14px',
          width: '36px', height: '36px',
          border: '1px solid rgba(255,255,255,0.55)',
          borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--white)', fontSize: '16px',
          background: 'rgba(0,0,0,0.25)', backdropFilter: 'blur(4px)',
          opacity: hovered ? 1 : 0,
          transform: hovered ? 'scale(1) rotate(0deg)' : 'scale(0.5) rotate(-45deg)',
          transition: 'all 0.45s cubic-bezier(0.16,1,0.3,1)',
        }}>⤢</div>

        {/* Label slides up on hover */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          padding: '32px 20px 20px',
          transform: hovered ? 'translateY(0)' : 'translateY(8px)',
          opacity: hovered ? 1 : 0.75,
          transition: 'all 0.45s cubic-bezier(0.16,1,0.3,1)',
        }}>
          <p style={{
            fontFamily: 'var(--font-display)',
            fontSize: item.wide ? '24px' : '19px',
            fontWeight: 300, color: 'var(--white)',
            marginBottom: '5px', lineHeight: 1.2,
          }}>{item.label}</p>
          <p style={{
            fontSize: '12px', color: 'rgba(255,255,255,0.65)',
            fontWeight: 300, lineHeight: 1.5,
            opacity: hovered ? 1 : 0,
            transform: hovered ? 'translateY(0)' : 'translateY(8px)',
            transition: 'all 0.4s cubic-bezier(0.16,1,0.3,1) 0.05s',
          }}>{item.desc}</p>
        </div>
      </div>
    </Reveal>
  );
}

function Lightbox({ item, all, onClose, onNav }) {
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => { setImgLoaded(false); }, [item?.id]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape')      onClose();
      if (e.key === 'ArrowLeft')   onNav(-1);
      if (e.key === 'ArrowRight')  onNav(1);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose, onNav]);

  if (!item) return null;
  const idx     = all.findIndex(i => i.id === item.id);
  const hasPrev = idx > 0;
  const hasNext = idx < all.length - 1;

  const NavBtn = ({ side, onClick: h, children }) => (
    <button onClick={h} style={{
      position: 'fixed', [side]: '20px', top: '50%',
      transform: 'translateY(-50%)', zIndex: 3100,
      width: '56px', height: '56px',
      background: 'rgba(255,255,255,0.08)',
      border: '1px solid rgba(255,255,255,0.18)',
      borderRadius: '50%', color: 'var(--white)',
      fontSize: '26px', cursor: 'pointer',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      backdropFilter: 'blur(8px)', transition: 'all 0.3s ease',
    }}
    onMouseEnter={e => { e.currentTarget.style.background = 'var(--gold)'; e.currentTarget.style.borderColor = 'var(--gold)'; }}
    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.18)'; }}
    >{children}</button>
  );

  return (
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0,
      background: 'rgba(4,3,1,0.96)',
      zIndex: 3000,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '20px', animation: 'fadeIn 0.3s ease',
    }}>
      {/* Keyboard hint */}
      <p style={{
        position: 'fixed', bottom: '20px', left: '50%',
        transform: 'translateX(-50%)',
        color: 'rgba(255,255,255,0.3)', fontSize: '11px',
        letterSpacing: '1.5px', zIndex: 3100, whiteSpace: 'nowrap',
      }}>← → to navigate · ESC to close</p>

      {hasPrev && <NavBtn side="left"  onClick={e => { e.stopPropagation(); onNav(-1); }}>‹</NavBtn>}
      {hasNext && <NavBtn side="right" onClick={e => { e.stopPropagation(); onNav(1);  }}>›</NavBtn>}

      {/* Panel */}
      <div onClick={e => e.stopPropagation()} style={{
        maxWidth: '900px', width: '100%', maxHeight: '90vh',
        animation: 'scaleIn 0.4s cubic-bezier(0.16,1,0.3,1)',
        position: 'relative', display: 'flex', flexDirection: 'column',
      }}>
        {/* Close */}
        <button onClick={onClose} style={{
          position: 'absolute', top: '14px', right: '14px', zIndex: 10,
          width: '42px', height: '42px',
          background: 'rgba(0,0,0,0.65)', border: '1px solid rgba(255,255,255,0.2)',
          borderRadius: '50%', color: 'white', fontSize: '20px', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          backdropFilter: 'blur(8px)', transition: 'background 0.3s', lineHeight: 1,
        }}
        onMouseEnter={e => e.currentTarget.style.background = 'var(--gold)'}
        onMouseLeave={e => e.currentTarget.style.background = 'rgba(0,0,0,0.65)'}
        >×</button>

        {/* Full image */}
        <div style={{
          position: 'relative', height: '62vh', minHeight: '300px',
          background: '#111', overflow: 'hidden',
        }}>
          {!imgLoaded && (
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(90deg, #141414 25%, #1e1e1e 50%, #141414 75%)',
              backgroundSize: '200% 100%',
              animation: 'shimmer 1.6s infinite linear',
            }} />
          )}
          <img
            key={item.id}
            src={item.img}
            alt={item.label}
            onLoad={() => setImgLoaded(true)}
            style={{
              width: '100%', height: '100%', objectFit: 'cover', display: 'block',
              opacity: imgLoaded ? 1 : 0, transition: 'opacity 0.5s ease',
            }}
          />
          <span style={{
            position: 'absolute', top: '20px', left: '20px',
            padding: '7px 16px', background: 'var(--gold)',
            color: 'var(--white)', fontSize: '9px',
            letterSpacing: '2.5px', textTransform: 'uppercase',
          }}>{item.cat}</span>
          <span style={{
            position: 'absolute', bottom: '18px', right: '18px',
            padding: '5px 14px',
            background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)',
            color: 'rgba(255,255,255,0.75)',
            fontSize: '11px', letterSpacing: '1px', fontFamily: 'var(--font-body)',
          }}>{idx + 1} / {all.length}</span>
        </div>

        {/* Caption */}
        <div style={{
          background: 'var(--white)',
          padding: '26px 36px',
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', gap: '20px', flexWrap: 'wrap',
        }}>
          <div>
            <h3 style={{
              fontFamily: 'var(--font-display)', fontSize: '26px',
              color: 'var(--charcoal)', marginBottom: '6px', fontWeight: 400,
            }}>{item.label}</h3>
            <p style={{ color: 'var(--mist)', fontSize: '14px', fontWeight: 300, lineHeight: 1.6 }}>
              {item.desc}
            </p>
          </div>
          {/* Neighbour thumbnails */}
          <div style={{ display: 'flex', gap: '6px', flexShrink: 0 }}>
            {[hasPrev && all[idx - 1], hasNext && all[idx + 1]].filter(Boolean).map(n => (
              <div key={n.id}
                onClick={() => onNav(n.id > item.id ? 1 : -1)}
                style={{
                  width: '64px', height: '48px', overflow: 'hidden',
                  cursor: 'pointer', opacity: 0.55, transition: 'opacity 0.3s',
                  border: '1px solid var(--beige-dark)',
                }}
                onMouseEnter={e => e.currentTarget.style.opacity = 1}
                onMouseLeave={e => e.currentTarget.style.opacity = 0.55}
              >
                <img src={n.thumb} alt={n.label} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function GalleryPage() {
  const [activeCat, setActiveCat] = useState('All');
  const [lightbox,  setLightbox]  = useState(null);

  const filtered = activeCat === 'All' ? GALLERY : GALLERY.filter(g => g.cat === activeCat);

  const navigate = useCallback((dir) => {
    if (!lightbox) return;
    const idx     = filtered.findIndex(i => i.id === lightbox.id);
    const nextIdx = idx + dir;
    if (nextIdx >= 0 && nextIdx < filtered.length) setLightbox(filtered[nextIdx]);
  }, [filtered, lightbox]);

  return (
    <div style={{ paddingTop: '100px', minHeight: '100vh', background: 'var(--cream)' }}>

      {/* HEADER */}
      <section style={{ padding: '90px 60px 60px', textAlign: 'center' }}>
        <Reveal>
          <p className="section-label" style={{ marginBottom: '18px' }}>Visual Journey</p>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(52px, 9vw, 120px)',
            fontWeight: 300, color: 'var(--charcoal)',
            lineHeight: 0.92, marginBottom: '20px',
          }}>
            The Elara<br /><em>Collection</em>
          </h1>
          <div style={{ width: '56px', height: '1px', background: 'var(--gold)', margin: '0 auto 24px' }} />
          <p style={{ color: 'var(--slate)', fontSize: '17px', maxWidth: '500px', margin: '0 auto', lineHeight: 1.8 }}>
            A curated glimpse into the spaces, flavors, and moments that define the Elara experience.
          </p>
        </Reveal>
      </section>

      {/* FILTER PILLS with count badges */}
      <div style={{ padding: '0 60px 44px', textAlign: 'center' }}>
        <Reveal delay={0.12}>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {CATS.map(cat => {
              const count  = cat === 'All' ? GALLERY.length : GALLERY.filter(g => g.cat === cat).length;
              const active = activeCat === cat;
              return (
                <button key={cat} onClick={() => setActiveCat(cat)} style={{
                  padding: '9px 20px',
                  background: active ? 'var(--charcoal)' : 'transparent',
                  color: active ? 'var(--white)' : 'var(--slate)',
                  border: `1px solid ${active ? 'var(--charcoal)' : 'var(--beige-dark)'}`,
                  fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase',
                  cursor: 'pointer', fontFamily: 'var(--font-body)',
                  transition: 'all 0.3s ease',
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                }}>
                  {cat}
                  <span style={{
                    fontSize: '9px',
                    background: active ? 'var(--gold)' : 'var(--beige)',
                    color: active ? 'var(--white)' : 'var(--mist)',
                    padding: '2px 7px', borderRadius: '20px', transition: 'all 0.3s',
                  }}>{count}</span>
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>

      {/* GALLERY GRID */}
      <section style={{ padding: '0 28px 100px' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          {filtered.length > 0 ? (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '14px',
            }}>
              {filtered.map((item, i) => (
                <GalleryCard key={item.id} item={item} index={i} onClick={setLightbox} />
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '100px 40px', color: 'var(--mist)' }}>
              <div style={{ fontSize: '56px', marginBottom: '20px' }}>🔍</div>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '28px', color: 'var(--charcoal)', marginBottom: '10px' }}>
                No Photos Found
              </p>
              <p style={{ fontSize: '15px' }}>Try a different category.</p>
            </div>
          )}
        </div>
      </section>

      {/* STATS STRIP */}
      <section style={{ background: 'var(--charcoal)', padding: '72px 60px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '40px', textAlign: 'center' }}>
            {[
              { num: '15+', label: 'Unique Spaces', icon: '🏛' },
              { num: '128', label: 'Luxury Suites', icon: '🛏' },
              { num: '3',   label: 'Restaurants',   icon: '🍽' },
              { num: '2',   label: 'Pools',         icon: '🏊' },
              { num: '1952',label: 'Est. Year',     icon: '✦'  },
            ].map(({ num, label, icon }) => (
              <Reveal key={label}>
                <div>
                  <div style={{ fontSize: '26px', marginBottom: '10px' }}>{icon}</div>
                  <div style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '50px', fontWeight: 300,
                    color: 'var(--gold)', lineHeight: 1,
                  }}>{num}</div>
                  <div style={{
                    fontSize: '10px', letterSpacing: '2.5px',
                    color: 'rgba(255,255,255,0.45)',
                    textTransform: 'uppercase', marginTop: '10px',
                  }}>{label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {lightbox && (
        <Lightbox
          item={lightbox}
          all={filtered}
          onClose={() => setLightbox(null)}
          onNav={navigate}
        />
      )}
    </div>
  );
}