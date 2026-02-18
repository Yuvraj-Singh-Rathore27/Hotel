import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';

// ── Lazy-loaded About section image ──────────────────────────────────────────
function AboutImage() {
  const [loaded, setLoaded] = useState(false);
  const [error,  setError]  = useState(false);
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {/* Shimmer skeleton while loading */}
      {!loaded && !error && (
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(90deg, #ddd6c8 25%, #ede6d8 50%, #ddd6c8 75%)',
          backgroundSize: '200% 100%',
          animation: 'shimmer 1.5s infinite linear',
        }} />
      )}
      <img
        src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=85"
        alt="Elara Hotel — elegant lobby and architecture since 1952"
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
        style={{
          width: '100%', height: '100%',
          objectFit: 'cover', objectPosition: 'center',
          display: 'block',
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.6s ease',
        }}
      />
      {/* Fallback if image fails */}
      {error && (
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(145deg, var(--beige), var(--cream))',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{ fontSize: '90px', marginBottom: '16px' }}>🏛</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '13px', letterSpacing: '5px', color: 'var(--gold)', textTransform: 'uppercase' }}>
            Est. 1952
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Marquee strip data ─────────────────────────────────────────────────────── */
const MARQUEE_ITEMS = [
  '✦ Fine Dining',
  '✦ Infinity Pool',
  '✦ The Elara Spa',
  '✦ Concierge',
  '✦ Michelin Stars',
  '✦ Private Events',
  '✦ Helicopter Transfers',
  '✦ Ocean Views',
];

/* ── Services data ──────────────────────────────────────────────────────────── */
const SERVICES = [
  { icon: '🛏', title: 'Luxury Suites',   desc: 'Bespoke interiors with panoramic views, handcrafted furnishings, and every comfort imaginable across 128 private suites.' },
  { icon: '🍽', title: 'Fine Dining',     desc: 'Three Michelin-starred restaurants showcasing local Californian produce elevated by world-renowned culinary artisans.' },
  { icon: '💆', title: 'The Elara Spa',   desc: 'A sanctuary of restoration — ancient therapies fused with modern science across 12 private treatment suites.' },
  { icon: '🏊', title: 'Infinity Pool',   desc: 'Our rooftop infinity pool merges with the Pacific horizon, offering breathtaking vistas from sunrise to midnight.' },
  { icon: '🎭', title: 'Concierge',       desc: 'A dedicated 24-hour team curating bespoke experiences — from private yacht charters to backstage access and beyond.' },
  { icon: '🚁', title: 'Transfers',       desc: 'Arrive in style. Private helicopter and limousine transfers tailored to ensure a seamless, unforgettable arrival.' },
];

/* ── Testimonials ───────────────────────────────────────────────────────────── */
const TESTIMONIALS = [
  { quote: 'Elara transcends any notion of a hotel stay. It is a complete sensory experience that lingers long after departure.', author: 'James H.', loc: 'New York' },
  { quote: 'The staff anticipated our every need. The spa was nothing short of transformative. We will absolutely return.', author: 'Sophie L.', loc: 'London' },
  { quote: 'An architectural masterpiece matched only by the extraordinary caliber of its culinary program. World-class.', author: 'Marco R.', loc: 'Milan' },
];

function ServiceCard({ service, index }) {
  const [hovered, setHovered] = useState(false);
  return (
    <Reveal delay={index * 0.07}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          padding:    '52px 40px',
          background: hovered ? 'var(--gold)' : 'rgba(255,255,255,0.04)',
          border:     '1px solid rgba(255,255,255,0.06)',
          transition: 'all 0.4s cubic-bezier(0.16,1,0.3,1)',
          cursor:     'default',
          height:     '100%',
        }}
      >
        <div style={{ fontSize: '44px', marginBottom: '24px' }}>{service.icon}</div>
        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontSize:   '22px',
          fontWeight: 400,
          color:      'var(--white)',
          marginBottom: '16px',
        }}>{service.title}</h3>
        <p style={{
          fontSize:   '14px',
          lineHeight: 1.85,
          fontWeight: 300,
          color:      hovered ? 'rgba(255,255,255,0.9)' : 'var(--mist)',
          transition: 'color 0.3s',
        }}>{service.desc}</p>
      </div>
    </Reveal>
  );
}

export default function HomePage() {
  const [heroReady, setHeroReady] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setHeroReady(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setActiveTestimonial(i => (i + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <div>

      {/* ── HERO ──────────────────────────────────────────────────────────────── */}
      <section style={{ position: 'relative', height: '100vh', minHeight: '700px', overflow: 'hidden' }}>

        {/* Dark atmospheric background */}
        <div style={{
          position: 'absolute', inset: 0,
          background: `
            radial-gradient(ellipse 80% 60% at 70% 40%, rgba(60,42,15,0.6) 0%, transparent 60%),
            linear-gradient(160deg, #0d0a04 0%, #1a1208 35%, #120e06 70%, #080603 100%)
          `,
        }} />

        {/* Grid texture */}
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.12,
          backgroundImage: `
            repeating-linear-gradient(0deg,  transparent, transparent 79px, rgba(201,168,76,0.4) 79px, rgba(201,168,76,0.4) 80px),
            repeating-linear-gradient(90deg, transparent, transparent 79px, rgba(201,168,76,0.15) 79px, rgba(201,168,76,0.15) 80px)
          `,
        }} />

        {/* Floating ornamental rings */}
        {[320, 220, 140].map((size, i) => (
          <div key={size} style={{
            position: 'absolute',
            top: '12%', right: '6%',
            width: size, height: size,
            border: `1px solid rgba(201,168,76,${0.12 + i * 0.06})`,
            borderRadius: '50%',
            animation: `float ${8 + i}s ease-in-out infinite ${i * 0.8}s`,
          }} />
        ))}

        {/* Vertical lines deco */}
        {[15, 25, 35].map((pct, i) => (
          <div key={pct} style={{
            position: 'absolute', top: '20%', bottom: '20%',
            left: `${pct}%`,
            width: '1px',
            background: `linear-gradient(to bottom, transparent, rgba(201,168,76,${0.08 + i * 0.04}), transparent)`,
          }} />
        ))}

        {/* Hero Content */}
        <div style={{
          position:       'relative', zIndex: 2,
          display:        'flex', flexDirection: 'column',
          alignItems:     'center', justifyContent: 'center',
          height:         '100%',
          textAlign:      'center',
          padding:        '0 24px',
        }}>
          <div style={{
            opacity:    heroReady ? 1 : 0,
            transform:  heroReady ? 'none' : 'translateY(16px)',
            transition: 'all 0.7s cubic-bezier(0.16,1,0.3,1) 0.15s',
          }}>
            <p style={{ color: 'var(--gold)', fontSize: '11px', letterSpacing: '5px', textTransform: 'uppercase', marginBottom: '28px' }}>
              ✦ Welcome to ✦
            </p>
          </div>

          <div style={{
            opacity:    heroReady ? 1 : 0,
            transform:  heroReady ? 'none' : 'translateY(28px)',
            transition: 'all 0.9s cubic-bezier(0.16,1,0.3,1) 0.35s',
          }}>
            <h1 style={{
              fontFamily: 'var(--font-display)',
              fontSize:   'clamp(80px, 14vw, 180px)',
              fontWeight: 300,
              color:      'var(--white)',
              lineHeight: 0.88,
              letterSpacing: '-3px',
            }}>Elara</h1>
            <p style={{
              fontFamily: 'var(--font-display)',
              fontSize:   'clamp(14px, 2.5vw, 24px)',
              fontWeight: 300,
              color:      'rgba(255,255,255,0.4)',
              letterSpacing: '14px',
              textTransform: 'uppercase',
              margin:     '12px 0 52px',
            }}>Hotel & Spa</p>
          </div>

          <div style={{
            opacity:    heroReady ? 1 : 0,
            transform:  heroReady ? 'none' : 'translateY(18px)',
            transition: 'all 0.7s cubic-bezier(0.16,1,0.3,1) 0.65s',
            display:    'flex', gap: '18px', flexWrap: 'wrap', justifyContent: 'center',
          }}>
            <Link to="/contact" className="btn btn-gold" style={{ textDecoration: 'none' }}>
              Reserve Your Stay
            </Link>
            <Link to="/gallery" className="btn btn-outline-white" style={{ textDecoration: 'none' }}>
              Explore Gallery
            </Link>
          </div>

          {/* Scroll cue */}
          <div style={{
            position:   'absolute', bottom: '44px', left: '50%',
            transform:  'translateX(-50%)',
            display:    'flex', flexDirection: 'column', alignItems: 'center', gap: '10px',
            opacity:    heroReady ? 0.55 : 0,
            transition: 'opacity 1s ease 1.2s',
            animation:  heroReady ? 'float 2.8s ease-in-out infinite' : 'none',
          }}>
            <p style={{ color: 'var(--white)', fontSize: '9px', letterSpacing: '4px', textTransform: 'uppercase' }}>Scroll</p>
            <div style={{ width: '1px', height: '44px', background: 'linear-gradient(to bottom, var(--gold), transparent)' }} />
          </div>
        </div>
      </section>

      {/* ── MARQUEE ──────────────────────────────────────────────────────────────── */}
      <div style={{ background: 'var(--gold)', padding: '16px 0', overflow: 'hidden' }}>
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} style={{
              fontFamily:    'var(--font-display)',
              fontSize:      '16px',
              fontWeight:    300,
              color:         'var(--white)',
              padding:       '0 32px',
              whiteSpace:    'nowrap',
              letterSpacing: '1px',
              fontStyle:     'italic',
            }}>{item}</span>
          ))}
        </div>
      </div>

      {/* ── ABOUT ────────────────────────────────────────────────────────────────── */}
      <section style={{ padding: '130px 60px', maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '100px', alignItems: 'center' }}>

          {/* Left: visual */}
          <Reveal direction="right">
            <div style={{ position: 'relative' }}>
              {/* Gold corner frame decorations */}
              <div style={{ position: 'absolute', top: '-24px', left: '-24px', width: '100px', height: '100px', border: '1px solid var(--gold)', opacity: 0.35, zIndex: 2, pointerEvents: 'none' }} />
              <div style={{ position: 'absolute', bottom: '-24px', right: '-24px', width: '70px', height: '70px', background: 'var(--gold)', opacity: 0.14, zIndex: 2, pointerEvents: 'none' }} />

              {/* Real hotel image */}
              <div style={{
                aspectRatio: '3/4',
                position:    'relative',
                overflow:    'hidden',
              }}>
                <AboutImage />

                {/* Subtle dark vignette at bottom */}
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to top, rgba(10,8,3,0.55) 0%, transparent 55%)',
                  pointerEvents: 'none',
                }} />

                {/* Est. badge overlay */}
                <div style={{
                  position:      'absolute',
                  bottom:        '28px',
                  left:          '28px',
                  padding:       '14px 22px',
                  background:    'rgba(10,8,3,0.65)',
                  backdropFilter: 'blur(10px)',
                  border:        '1px solid rgba(201,168,76,0.35)',
                }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '11px', letterSpacing: '5px', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: '4px' }}>
                    Established
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '32px', color: 'var(--white)', fontWeight: 300, lineHeight: 1 }}>
                    1952
                  </div>
                </div>

                {/* Decorative inner border */}
                <div style={{ position: 'absolute', inset: '16px', border: '1px solid rgba(201,168,76,0.18)', pointerEvents: 'none' }} />
              </div>
            </div>
          </Reveal>

          {/* Right: text */}
          <Reveal delay={0.18}>
            <p className="section-label" style={{ marginBottom: '20px' }}>Our Story</p>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize:   'clamp(38px, 4.5vw, 62px)',
              color:      'var(--charcoal)',
              marginBottom: '28px',
              lineHeight: 1.06,
            }}>
              A Legacy of<br /><em>Extraordinary</em><br />Hospitality
            </h2>
            <div style={{ width: '56px', height: '1px', background: 'var(--gold)', marginBottom: '32px' }} />
            <p style={{ color: 'var(--slate)', fontSize: '16px', lineHeight: 1.9, marginBottom: '20px' }}>
              Since 1952, Elara Hotel & Spa has been the sanctuary of choice for discerning travelers who seek more than accommodation — they seek an experience that transcends expectation.
            </p>
            <p style={{ color: 'var(--slate)', fontSize: '16px', lineHeight: 1.9, marginBottom: '44px' }}>
              Nestled along the California coast, our property marries classical European elegance with warm Californian light, creating spaces that inspire wonder at every turn.
            </p>

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '28px', marginBottom: '48px' }}>
              {[
                { num: '72+', label: 'Years of Excellence' },
                { num: '128',  label: 'Luxury Suites'      },
                { num: '3',    label: 'Michelin Stars'      },
                { num: '98%',  label: 'Guest Satisfaction'  },
              ].map(({ num, label }) => (
                <div key={label}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '44px', fontWeight: 300, color: 'var(--gold)', lineHeight: 1 }}>{num}</div>
                  <div style={{ fontSize: '11px', letterSpacing: '1.5px', color: 'var(--mist)', textTransform: 'uppercase', marginTop: '6px' }}>{label}</div>
                </div>
              ))}
            </div>

            <Link to="/rooms" className="btn btn-outline" style={{ textDecoration: 'none' }}>
              Explore Our Rooms
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── SERVICES ──────────────────────────────────────────────────────────────── */}
      <section style={{ background: 'var(--charcoal)', padding: '120px 60px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <Reveal style={{ textAlign: 'center', marginBottom: '80px' }}>
            <p className="section-label" style={{ marginBottom: '20px' }}>What We Offer</p>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize:   'clamp(38px, 4.5vw, 60px)',
              color:      'var(--white)',
              lineHeight: 1.06,
            }}>
              Curated Experiences,<br /><em>Flawless</em> Execution
            </h2>
          </Reveal>

          <div style={{
            display:               'grid',
            gridTemplateColumns:   'repeat(auto-fit, minmax(300px, 1fr))',
            gap:                   '2px',
          }}>
            {SERVICES.map((svc, i) => <ServiceCard key={svc.title} service={svc} index={i} />)}
          </div>
        </div>
      </section>

      {/* ── FEATURE CALLOUT ───────────────────────────────────────────────────────── */}
      <section style={{ padding: '120px 60px', background: 'var(--beige)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
          <Reveal>
            <p className="section-label" style={{ marginBottom: '18px' }}>The Elara Experience</p>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize:   'clamp(36px, 4vw, 56px)',
              color:      'var(--charcoal)',
              marginBottom: '28px',
            }}>
              More Than a Stay.<br /><em>A Transformation.</em>
            </h2>
            <div style={{ width: '56px', height: '1px', background: 'var(--gold)', marginBottom: '28px' }} />
            <p style={{ color: 'var(--slate)', fontSize: '16px', lineHeight: 1.9, marginBottom: '36px' }}>
              From the moment your private transfer arrives to the lingering warmth of your farewell morning tea, every element at Elara is orchestrated with intention, subtlety, and heart.
            </p>
            <Link to="/rooms" className="btn btn-gold" style={{ textDecoration: 'none' }}>
              View Rooms & Suites
            </Link>
          </Reveal>

          <Reveal delay={0.18}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              {[
                { emoji: '🌅', label: 'Ocean Views',       sub: 'Every suite faces the Pacific' },
                { emoji: '🍳', label: 'Private Chef',      sub: 'In-suite dining on request' },
                { emoji: '🌿', label: 'Organic Gardens',   sub: 'Farm-to-table every meal' },
                { emoji: '🔒', label: 'Total Privacy',     sub: 'Discretion guaranteed' },
              ].map(({ emoji, label, sub }) => (
                <div key={label} style={{
                  background: 'var(--white)',
                  padding:    '32px 28px',
                  borderTop:  '2px solid var(--gold)',
                }}>
                  <div style={{ fontSize: '32px', marginBottom: '12px' }}>{emoji}</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '18px', color: 'var(--charcoal)', marginBottom: '6px' }}>{label}</div>
                  <div style={{ fontSize: '13px', color: 'var(--mist)', lineHeight: 1.6 }}>{sub}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────────────────────────────────── */}
      <section style={{ padding: '120px 60px', background: 'var(--cream)', position: 'relative', overflow: 'hidden' }}>
        {/* Decorative bg ring */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '800px', height: '800px',
          border: '1px solid var(--gold)',
          borderRadius: '50%', opacity: 0.05,
          pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
          <Reveal>
            <p className="section-label" style={{ marginBottom: '16px' }}>Guest Voices</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 4vw, 54px)', color: 'var(--charcoal)', marginBottom: '64px' }}>
              Moments That <em>Matter</em>
            </h2>
          </Reveal>

          {/* Testimonial carousel */}
          <Reveal delay={0.1}>
            <div style={{ position: 'relative', minHeight: '200px' }}>
              {TESTIMONIALS.map((t, i) => (
                <div key={i} style={{
                  position:   i === 0 ? 'relative' : 'absolute',
                  top:        0, left: 0, right: 0,
                  opacity:    i === activeTestimonial ? 1 : 0,
                  transform:  i === activeTestimonial ? 'translateY(0)' : 'translateY(20px)',
                  transition: 'all 0.7s cubic-bezier(0.16,1,0.3,1)',
                  visibility: i === activeTestimonial ? 'visible' : 'hidden',
                }}>
                  <p style={{
                    fontFamily: 'var(--font-display)',
                    fontSize:   'clamp(20px, 2.5vw, 26px)',
                    fontWeight: 300,
                    fontStyle:  'italic',
                    color:      'var(--charcoal)',
                    lineHeight: 1.6,
                    marginBottom: '32px',
                  }}>
                    "{t.quote}"
                  </p>
                  <div style={{ width: '40px', height: '1px', background: 'var(--gold)', margin: '0 auto 20px' }} />
                  <p style={{ fontSize: '12px', letterSpacing: '2.5px', textTransform: 'uppercase', color: 'var(--mist)' }}>
                    — {t.author}, {t.loc}
                  </p>
                </div>
              ))}
            </div>

            {/* Dots */}
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '48px' }}>
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTestimonial(i)}
                  style={{
                    width:      i === activeTestimonial ? '32px' : '8px',
                    height:     '8px',
                    borderRadius: '4px',
                    background: i === activeTestimonial ? 'var(--gold)' : 'var(--beige-dark)',
                    border:     'none',
                    cursor:     'pointer',
                    transition: 'all 0.4s ease',
                    padding:    0,
                  }}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── CTA BANNER ────────────────────────────────────────────────────────────── */}
      <section style={{
        background:  'var(--charcoal-mid)',
        padding:     '100px 60px',
        textAlign:   'center',
        position:    'relative',
        overflow:    'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `repeating-linear-gradient(45deg, rgba(201,168,76,0.03) 0px, transparent 1px, transparent 40px, rgba(201,168,76,0.03) 41px)`,
        }} />
        <Reveal>
          <p className="section-label" style={{ marginBottom: '20px' }}>Begin Your Journey</p>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize:   'clamp(42px, 6vw, 80px)',
            fontWeight: 300,
            color:      'var(--white)',
            marginBottom: '20px',
            lineHeight: 1.0,
          }}>
            Your Perfect Escape<br /><em>Awaits at Elara</em>
          </h2>
          <p style={{ color: 'var(--mist)', fontSize: '17px', maxWidth: '480px', margin: '0 auto 48px', lineHeight: 1.8 }}>
            Reserve your suite today and discover why Elara remains California's most celebrated retreat for over seven decades.
          </p>
          <Link to="/contact" className="btn btn-gold" style={{ textDecoration: 'none', fontSize: '12px', padding: '18px 52px' }}>
            Reserve Now — Complimentary Breakfast Included
          </Link>
        </Reveal>
      </section>

    </div>
  );
}