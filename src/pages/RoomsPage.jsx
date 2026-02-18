import { useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';

const ROOMS = [
  {
    id: 1,
    category: 'Suite',
    name: 'Pacific View Suite',
    tagline: 'Sunrise over the ocean, every morning.',
    price: '$880',
    sqft: '680 sq ft',
    guests: 2,
    features: ['King bed', 'Ocean terrace', 'Soaking tub', 'Butler service', 'Minibar', 'Walk-in wardrobe'],
    desc: 'Wake to an unobstructed canvas of Pacific blue. The Pacific View Suite blends warm walnut paneling with ivory linen in a space that feels both grand and intimately personal.',
    img:   'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=900&q=80',
    thumb: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=75',
    modalImg: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=85',
  },
  {
    id: 2,
    category: 'Suite',
    name: 'Garden Retreat',
    tagline: 'Immersed in nature, steps from luxury.',
    price: '$720',
    sqft: '580 sq ft',
    guests: 2,
    features: ['King bed', 'Private garden', 'Rain shower', 'Fireplace', 'Espresso bar', 'Day bed'],
    desc: 'Tucked among jasmine and olive trees, the Garden Retreat offers a secluded haven where the scent of fresh blooms drifts through floor-to-ceiling doors opening to a private courtyard.',
    img:   'https://images.unsplash.com/photo-1586105251261-72a756497a11?w=900&q=80',
    thumb: 'https://images.unsplash.com/photo-1586105251261-72a756497a11?w=600&q=75',
    modalImg: 'https://images.unsplash.com/photo-1586105251261-72a756497a11?w=1200&q=85',
  },
  {
    id: 3,
    category: 'Penthouse',
    name: 'The Presidential',
    tagline: 'The pinnacle of Elara living.',
    price: '$3,200',
    sqft: '2,400 sq ft',
    guests: 4,
    features: ['2 King bedrooms', '360° rooftop terrace', 'Private pool', 'Personal chef', 'Rolls-Royce transfer', 'Full kitchen'],
    desc: 'The Presidential occupies the entire top floor. A private pool, a rooftop terrace with panoramic California views, and a dedicated team of six await those who demand nothing short of the extraordinary.',
    img:   'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=900&q=80',
    thumb: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=75',
    modalImg: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=85',
  },
  {
    id: 4,
    category: 'Deluxe',
    name: 'Coastal Deluxe',
    tagline: 'Refined comfort, effortlessly elegant.',
    price: '$480',
    sqft: '420 sq ft',
    guests: 2,
    features: ['King bed', 'Partial ocean view', 'Marble bathroom', 'Nespresso', 'Smart TV', 'In-room safe'],
    desc: 'Our Coastal Deluxe rooms deliver the quintessential Elara experience — plush Italian linens, hand-selected art, and a glimpse of the Pacific through floor-length windows.',
    img:   'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=900&q=80',
    thumb: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=600&q=75',
    modalImg: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&q=85',
  },
  {
    id: 5,
    category: 'Suite',
    name: 'Honeymoon Suite',
    tagline: 'Love, elevated to an art form.',
    price: '$1,100',
    sqft: '820 sq ft',
    guests: 2,
    features: ['King canopy bed', 'Couples spa bath', 'Champagne welcome', 'Rose petal turndown', 'Private balcony', 'Couples massage'],
    desc: 'The Honeymoon Suite is a devotion to romance — a canopy bed draped in silk, a deep copper soaking tub for two, and a balcony from which to watch the sun dip below the California coast.',
    img:   'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=900&q=80',
    thumb: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&q=75',
    modalImg: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&q=85',
  },
  {
    id: 6,
    category: 'Deluxe',
    name: 'Courtyard Deluxe',
    tagline: 'Tranquil, sun-drenched, perfectly appointed.',
    price: '$420',
    sqft: '380 sq ft',
    guests: 2,
    features: ['Queen bed', 'Courtyard view', 'Walk-in shower', 'Writing desk', 'Curated minibar', 'Pillow menu'],
    desc: 'Overlooking our sculpture-dotted courtyard, these rooms are bathed in natural light and designed for guests who appreciate refinement without the need for ostentation.',
    img:   'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=900&q=80',
    thumb: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=600&q=75',
    modalImg: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=1200&q=85',
  },
];

const CATEGORIES = ['All', 'Deluxe', 'Suite', 'Penthouse'];

// ── Lazy image with shimmer skeleton ─────────────────────────────────────────
function LazyImage({ src, alt, style = {} }) {
  const [loaded, setLoaded] = useState(false);
  const [error,  setError]  = useState(false);
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {!loaded && !error && (
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(90deg, #ddd6c8 25%, #ede6d8 50%, #ddd6c8 75%)',
          backgroundSize: '200% 100%',
          animation: 'shimmer 1.5s infinite linear',
        }} />
      )}
      <img
        src={src} alt={alt}
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
        style={{
          width: '100%', height: '100%', objectFit: 'cover', display: 'block',
          opacity: loaded ? 1 : 0, transition: 'opacity 0.5s ease',
          ...style,
        }}
      />
      {error && (
        <div style={{
          position: 'absolute', inset: 0,
          background: 'var(--beige)',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          color: 'var(--mist)',
        }}>
          <span style={{ fontSize: '40px', marginBottom: '8px' }}>🏨</span>
          <span style={{ fontSize: '13px' }}>{alt}</span>
        </div>
      )}
    </div>
  );
}

// ── Amenity badge ─────────────────────────────────────────────────────────────
function AmenityBadge({ label }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: '6px',
      padding: '6px 14px', background: 'var(--beige)',
      fontSize: '12px', color: 'var(--slate)',
      fontWeight: 300, letterSpacing: '0.5px', whiteSpace: 'nowrap',
    }}>✓ {label}</span>
  );
}

// ── Room detail modal ─────────────────────────────────────────────────────────
function RoomModal({ room, onClose }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  if (!room) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(0,0,0,0.88)',
        zIndex: 2000,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '20px', animation: 'fadeIn 0.3s ease',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: 'var(--white)',
          maxWidth: '820px', width: '100%',
          maxHeight: '92vh', overflowY: 'auto',
          animation: 'scaleIn 0.4s cubic-bezier(0.16,1,0.3,1)',
          position: 'relative',
        }}
      >
        {/* Hero image */}
        <div style={{ height: '320px', position: 'relative', background: '#ddd', overflow: 'hidden' }}>
          {/* Shimmer while loading */}
          {!imgLoaded && (
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(90deg, #ccc6bc 25%, #ddd6c8 50%, #ccc6bc 75%)',
              backgroundSize: '200% 100%',
              animation: 'shimmer 1.5s infinite linear',
            }} />
          )}
          <img
            src={room.modalImg}
            alt={room.name}
            onLoad={() => setImgLoaded(true)}
            style={{
              width: '100%', height: '100%', objectFit: 'cover',
              opacity: imgLoaded ? 1 : 0, transition: 'opacity 0.55s ease',
              display: 'block',
            }}
          />
          {/* Dark gradient at bottom for readability */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 55%)',
          }} />
          {/* Category badge */}
          <span style={{
            position: 'absolute', top: '20px', left: '20px',
            padding: '6px 16px', background: 'var(--gold)',
            color: 'var(--white)', fontSize: '10px',
            letterSpacing: '2px', textTransform: 'uppercase',
          }}>{room.category}</span>
          {/* Close button */}
          <button
            onClick={onClose}
            style={{
              position: 'absolute', top: '16px', right: '16px',
              width: '40px', height: '40px', borderRadius: '50%',
              background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(6px)',
              border: '1px solid rgba(255,255,255,0.25)',
              color: 'white', fontSize: '20px', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              lineHeight: 1, transition: 'background 0.3s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--gold)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(0,0,0,0.45)'}
          >×</button>
          {/* Room name on image */}
          <div style={{ position: 'absolute', bottom: '20px', left: '24px' }}>
            <h2 style={{
              fontFamily: 'var(--font-display)', fontSize: '34px',
              color: 'var(--white)', fontWeight: 300,
              textShadow: '0 2px 12px rgba(0,0,0,0.4)',
            }}>{room.name}</h2>
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: '44px 48px' }}>
          {/* Price + tagline row */}
          <div style={{
            display: 'flex', justifyContent: 'space-between',
            alignItems: 'flex-start', marginBottom: '20px',
            flexWrap: 'wrap', gap: '12px',
          }}>
            <p style={{
              color: 'var(--gold)', fontSize: '15px',
              fontStyle: 'italic', fontFamily: 'var(--font-display)',
            }}>{room.tagline}</p>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '34px', color: 'var(--gold)', lineHeight: 1 }}>{room.price}</div>
              <div style={{ fontSize: '12px', color: 'var(--mist)', letterSpacing: '1px', marginTop: '3px' }}>per night</div>
            </div>
          </div>

          <div style={{ width: '48px', height: '1px', background: 'var(--gold)', marginBottom: '20px' }} />

          {/* Quick info pills */}
          <div style={{ display: 'flex', gap: '20px', marginBottom: '24px', flexWrap: 'wrap' }}>
            {[`📐 ${room.sqft}`, `👤 Up to ${room.guests} guests`].map(info => (
              <span key={info} style={{
                fontSize: '13px', color: 'var(--slate)',
                padding: '6px 16px', background: 'var(--beige)',
                letterSpacing: '0.5px',
              }}>{info}</span>
            ))}
          </div>

          <p style={{ color: 'var(--slate)', fontSize: '15px', lineHeight: 1.9, marginBottom: '32px' }}>
            {room.desc}
          </p>

          {/* Features */}
          <div style={{ marginBottom: '40px' }}>
            <p style={{
              fontSize: '10px', letterSpacing: '3px', textTransform: 'uppercase',
              color: 'var(--mist)', marginBottom: '14px',
            }}>Room Features</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {room.features.map(f => <AmenityBadge key={f} label={f} />)}
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <Link
              to="/contact"
              className="btn btn-gold"
              style={{ textDecoration: 'none', flex: '1', justifyContent: 'center' }}
              onClick={onClose}
            >
              Reserve This Room
            </Link>
            <button
              onClick={onClose}
              className="btn btn-outline"
              style={{ flex: '1', justifyContent: 'center' }}
            >
              View More Rooms
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Room card ─────────────────────────────────────────────────────────────────
function RoomCard({ room, onClick, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Reveal delay={index * 0.08}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={() => onClick(room)}
        style={{
          background: 'var(--white)',
          cursor: 'pointer', overflow: 'hidden',
          boxShadow: hovered
            ? '0 32px 80px rgba(30,30,30,0.16)'
            : '0 2px 20px rgba(30,30,30,0.06)',
          transform: hovered ? 'translateY(-6px)' : 'none',
          transition: 'all 0.45s cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        {/* Image */}
        <div style={{
          height: '240px', position: 'relative',
          overflow: 'hidden', background: 'var(--beige)',
        }}>
          {/* Zoom on hover */}
          <div style={{
            position: 'absolute', inset: 0,
            transform: hovered ? 'scale(1.08)' : 'scale(1)',
            transition: 'transform 0.65s cubic-bezier(0.16,1,0.3,1)',
          }}>
            <LazyImage src={room.thumb} alt={room.name} />
          </div>

          {/* Gradient overlay */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to top, rgba(10,8,3,0.6) 0%, transparent 60%)',
            opacity: hovered ? 1 : 0.3,
            transition: 'opacity 0.4s ease',
          }} />

          {/* Category badge */}
          <span style={{
            position: 'absolute', top: '14px', left: '14px',
            padding: '5px 14px', background: 'var(--gold)',
            color: 'var(--white)', fontSize: '9px',
            letterSpacing: '2px', textTransform: 'uppercase',
          }}>{room.category}</span>

          {/* View details CTA */}
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            opacity: hovered ? 1 : 0,
            transition: 'opacity 0.35s ease',
          }}>
            <span style={{
              color: 'var(--white)', fontSize: '11px',
              letterSpacing: '3px', textTransform: 'uppercase',
              border: '1px solid rgba(255,255,255,0.6)',
              padding: '10px 24px',
              backdropFilter: 'blur(4px)',
              background: 'rgba(0,0,0,0.2)',
            }}>View Details →</span>
          </div>
        </div>

        {/* Text content */}
        <div style={{ padding: '28px 32px 32px' }}>
          <div style={{
            display: 'flex', justifyContent: 'space-between',
            alignItems: 'flex-start', marginBottom: '10px',
          }}>
            <h3 style={{
              fontFamily: 'var(--font-display)', fontSize: '22px',
              color: 'var(--charcoal)', lineHeight: 1.2,
            }}>{room.name}</h3>
            <div style={{ textAlign: 'right', flexShrink: 0, marginLeft: '12px' }}>
              <div style={{
                fontFamily: 'var(--font-display)', fontSize: '22px',
                color: 'var(--gold)', lineHeight: 1,
              }}>{room.price}</div>
              <div style={{ fontSize: '11px', color: 'var(--mist)', marginTop: '3px' }}>/ night</div>
            </div>
          </div>

          <p style={{
            color: 'var(--mist)', fontSize: '13px',
            fontStyle: 'italic', fontFamily: 'var(--font-display)',
            marginBottom: '16px', lineHeight: 1.4,
          }}>{room.tagline}</p>

          <div style={{ display: 'flex', gap: '16px', marginBottom: '20px' }}>
            <span style={{ fontSize: '12px', color: 'var(--mist)' }}>📐 {room.sqft}</span>
            <span style={{ fontSize: '12px', color: 'var(--mist)' }}>👤 Up to {room.guests}</span>
          </div>

          {/* Feature tags */}
          <div style={{ display: 'flex', gap: '7px', flexWrap: 'wrap' }}>
            {room.features.slice(0, 3).map(f => (
              <span key={f} style={{
                padding: '4px 10px', background: 'var(--beige)',
                fontSize: '11px', color: 'var(--slate)',
              }}>{f}</span>
            ))}
            {room.features.length > 3 && (
              <span style={{
                padding: '4px 10px', background: 'var(--gold-pale)',
                fontSize: '11px', color: 'var(--gold)',
              }}>+{room.features.length - 3} more</span>
            )}
          </div>
        </div>
      </div>
    </Reveal>
  );
}

// ── Main RoomsPage ────────────────────────────────────────────────────────────
export default function RoomsPage() {
  const [filter,   setFilter]   = useState('All');
  const [selected, setSelected] = useState(null);

  const filtered = filter === 'All' ? ROOMS : ROOMS.filter(r => r.category === filter);

  return (
    <div style={{ paddingTop: '100px', minHeight: '100vh' }}>

      {/* PAGE HEADER */}
      <section style={{
        background: 'var(--charcoal)',
        padding: '100px 60px 80px',
        textAlign: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* BG vertical lines */}
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.06,
          backgroundImage: `repeating-linear-gradient(90deg, rgba(201,168,76,0.6) 0px, transparent 1px, transparent 79px, rgba(201,168,76,0.6) 80px)`,
        }} />
        <Reveal>
          <p className="section-label" style={{ marginBottom: '18px' }}>Accommodation</p>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(52px, 8vw, 110px)',
            fontWeight: 300, color: 'var(--white)',
            lineHeight: 0.92, marginBottom: '24px',
          }}>
            Rooms &<br /><em>Suites</em>
          </h1>
          <div style={{ width: '56px', height: '1px', background: 'var(--gold)', margin: '0 auto 24px' }} />
          <p style={{ color: 'var(--mist)', fontSize: '17px', maxWidth: '520px', margin: '0 auto', lineHeight: 1.8 }}>
            From our intimate Deluxe rooms to the legendary Presidential suite, every space at Elara is a world apart.
          </p>
        </Reveal>
      </section>

      {/* FILTER TABS */}
      <div style={{ background: 'var(--beige)', padding: '0 60px' }}>
        <div style={{
          maxWidth: '1280px', margin: '0 auto',
          display: 'flex', borderBottom: '1px solid var(--beige-dark)',
          overflowX: 'auto',
        }}>
          {CATEGORIES.map(cat => {
            const count = cat === 'All' ? ROOMS.length : ROOMS.filter(r => r.category === cat).length;
            return (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                style={{
                  padding: '20px 32px',
                  background: 'transparent', border: 'none',
                  borderBottom: cat === filter ? '2px solid var(--gold)' : '2px solid transparent',
                  color: cat === filter ? 'var(--gold)' : 'var(--slate)',
                  fontSize: '11px', letterSpacing: '2.5px',
                  textTransform: 'uppercase', cursor: 'pointer',
                  fontFamily: 'var(--font-body)',
                  fontWeight: cat === filter ? 500 : 300,
                  transition: 'all 0.3s ease', whiteSpace: 'nowrap',
                  display: 'flex', alignItems: 'center', gap: '8px',
                }}
              >
                {cat}
                <span style={{
                  fontSize: '9px',
                  background: cat === filter ? 'var(--gold)' : 'var(--beige-dark)',
                  color: cat === filter ? 'var(--white)' : 'var(--mist)',
                  padding: '2px 8px', borderRadius: '20px',
                  transition: 'all 0.3s',
                }}>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ROOM GRID */}
      <section style={{ padding: '80px 60px 120px', background: 'var(--cream)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
            gap: '32px',
          }}>
            {filtered.map((room, i) => (
              <RoomCard key={room.id} room={room} index={i} onClick={setSelected} />
            ))}
          </div>
        </div>
      </section>

      {/* AMENITIES GRID */}
      <section style={{ background: 'var(--charcoal)', padding: '80px 60px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <Reveal style={{ textAlign: 'center', marginBottom: '52px' }}>
            <p className="section-label" style={{ marginBottom: '16px' }}>Included in Every Room</p>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(30px, 3vw, 44px)',
              color: 'var(--white)',
            }}>Every Stay, Every Detail</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '2px' }}>
              {[
                { icon: '🍳', text: 'Complimentary Breakfast' },
                { icon: '🚗', text: 'Valet Parking'          },
                { icon: '📶', text: 'High-Speed WiFi'        },
                { icon: '🧴', text: "L'Occitane Amenities"   },
                { icon: '🛎', text: '24/7 Room Service'      },
                { icon: '🧺', text: 'Daily Housekeeping'     },
                { icon: '🍷', text: 'Evening Turndown'       },
                { icon: '📰', text: 'Daily Press Selection'  },
              ].map(({ icon, text }) => (
                <div
                  key={text}
                  style={{
                    textAlign: 'center', padding: '32px 16px',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.05)',
                    transition: 'all 0.3s ease',
                    cursor: 'default',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(201,168,76,0.08)';
                    e.currentTarget.style.borderColor = 'rgba(201,168,76,0.3)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
                  }}
                >
                  <div style={{ fontSize: '32px', marginBottom: '12px' }}>{icon}</div>
                  <div style={{ fontSize: '12px', color: 'var(--mist)', letterSpacing: '0.5px', lineHeight: 1.5 }}>{text}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--gold-pale)', padding: '80px 60px', textAlign: 'center' }}>
        <Reveal>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(32px, 4vw, 52px)',
            color: 'var(--charcoal)', marginBottom: '20px',
          }}>
            Ready to Find Your <em>Perfect Room?</em>
          </h2>
          <p style={{ color: 'var(--slate)', maxWidth: '440px', margin: '0 auto 36px', lineHeight: 1.8 }}>
            Our reservations team is available around the clock to help you choose the suite that best fits your desires.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn btn-gold" style={{ textDecoration: 'none' }}>
              Request a Reservation
            </Link>
            <a href="tel:+18004527700" className="btn btn-outline" style={{ textDecoration: 'none' }}>
              Call +1 (800) 452-7700
            </a>
          </div>
        </Reveal>
      </section>

      {selected && <RoomModal room={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}