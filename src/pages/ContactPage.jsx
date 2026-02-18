import { useState } from 'react';
import Reveal from '../components/Reveal';

const FAQS = [
  { q: 'What is the check-in and check-out time?',              a: 'Check-in is from 3:00 PM and check-out is by 12:00 PM. Early check-in and late check-out can be arranged upon request, subject to availability.' },
  { q: 'Is breakfast included in the room rate?',              a: 'All room rates at Elara include a complimentary gourmet breakfast for two, served at La Mer or in your suite via room service.' },
  { q: 'Do you offer airport or helicopter transfers?',        a: 'Yes. We offer private limousine and helicopter transfers from both SFO and SJC. Please contact our concierge team at least 48 hours prior to arrival.' },
  { q: 'Are pets allowed at Elara?',                           a: 'We welcome well-behaved dogs in select garden-facing suites. Please notify us at the time of booking. A non-refundable amenity fee applies.' },
  { q: 'Is the spa available to non-hotel guests?',            a: 'The Elara Spa is exclusively for hotel guests and members of our Elara Circle wellness program. Reservations are strongly recommended.' },
];

function FaqItem({ faq, index }) {
  const [open, setOpen] = useState(false);

  return (
    <Reveal delay={index * 0.06}>
      <div
        style={{
          borderBottom: '1px solid var(--beige-dark)',
          overflow:     'hidden',
        }}
      >
        <button
          onClick={() => setOpen(o => !o)}
          style={{
            width:          '100%',
            display:        'flex',
            justifyContent: 'space-between',
            alignItems:     'center',
            padding:        '24px 0',
            background:     'transparent',
            border:         'none',
            cursor:         'pointer',
            textAlign:      'left',
            gap:            '16px',
          }}
        >
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize:   '18px',
            color:      open ? 'var(--gold)' : 'var(--charcoal)',
            fontWeight: 400,
            transition: 'color 0.3s',
          }}>{faq.q}</span>
          <span style={{
            fontSize:   '24px',
            color:      'var(--gold)',
            flexShrink: 0,
            transform:  open ? 'rotate(45deg)' : 'rotate(0)',
            transition: 'transform 0.35s cubic-bezier(0.16,1,0.3,1)',
            lineHeight: 1,
          }}>+</span>
        </button>
        <div style={{
          maxHeight:  open ? '200px' : '0',
          overflow:   'hidden',
          transition: 'max-height 0.45s cubic-bezier(0.16,1,0.3,1)',
        }}>
          <p style={{ color: 'var(--slate)', fontSize: '15px', lineHeight: 1.85, paddingBottom: '24px', fontWeight: 300 }}>
            {faq.a}
          </p>
        </div>
      </div>
    </Reveal>
  );
}

export default function ContactPage() {
  const [form,      setForm]      = useState({ name: '', email: '', phone: '', checkin: '', checkout: '', guests: '1', room: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading,   setLoading]   = useState(false);

  const set = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 2000);
  };

  return (
    <div style={{ paddingTop: '100px', minHeight: '100vh' }}>

      {/* ── PAGE HEADER ───────────────────────────────────────────────────────── */}
      <section style={{
        background: 'var(--beige)',
        padding:    '90px 60px 80px',
        textAlign:  'center',
        position:   'relative',
        overflow:   'hidden',
      }}>
        {/* Decorative rings */}
        {[600, 400, 250].map((s, i) => (
          <div key={s} style={{
            position:     'absolute',
            top:          '50%', left: '50%',
            transform:    'translate(-50%, -50%)',
            width:        s, height: s,
            border:       '1px solid var(--gold)',
            borderRadius: '50%',
            opacity:      0.06 + i * 0.03,
            pointerEvents: 'none',
          }} />
        ))}
        <Reveal>
          <p className="section-label" style={{ marginBottom: '18px' }}>Get In Touch</p>
          <h1 style={{
            fontFamily:  'var(--font-display)',
            fontSize:    'clamp(52px, 8vw, 110px)',
            fontWeight:  300,
            color:       'var(--charcoal)',
            lineHeight:  0.92,
            marginBottom: '24px',
          }}>
            Plan Your<br /><em>Perfect Stay</em>
          </h1>
          <div style={{ width: '56px', height: '1px', background: 'var(--gold)', margin: '0 auto 24px' }} />
          <p style={{ color: 'var(--slate)', fontSize: '17px', maxWidth: '480px', margin: '0 auto', lineHeight: 1.8 }}>
            Our reservations team is on hand 24 hours a day to help craft your ideal Elara experience.
          </p>
        </Reveal>
      </section>

      {/* ── CONTACT STRIP ─────────────────────────────────────────────────────── */}
      <section style={{ background: 'var(--gold)', padding: '48px 60px' }}>
        <div style={{
          maxWidth:              '1100px',
          margin:                '0 auto',
          display:               'grid',
          gridTemplateColumns:   'repeat(auto-fit, minmax(200px, 1fr))',
          gap:                   '32px',
          textAlign:             'center',
        }}>
          {[
            { icon: '📞', label: 'Call Us',       value: '+1 (800) 452-7700',   sub: 'Available 24 / 7'          },
            { icon: '✉',  label: 'Email',         value: 'stay@elarahotel.com',  sub: 'Response within 2 hours'   },
            { icon: '📍', label: 'Address',       value: '24 Riviera Boulevard',  sub: 'Monte Sereno, CA 95030'   },
            { icon: '🕐', label: 'Hours',         value: 'Always Open',           sub: 'We never close'           },
          ].map(({ icon, label, value, sub }) => (
            <div key={label}>
              <div style={{ fontSize: '28px', marginBottom: '10px' }}>{icon}</div>
              <p style={{ fontSize: '10px', letterSpacing: '2.5px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)', marginBottom: '6px' }}>{label}</p>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '18px', color: 'var(--white)', marginBottom: '4px' }}>{value}</p>
              <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.65)' }}>{sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── MAIN CONTENT ──────────────────────────────────────────────────────── */}
      <section style={{ padding: '100px 60px', background: 'var(--cream)' }}>
        <div style={{
          maxWidth:            '1280px',
          margin:              '0 auto',
          display:             'grid',
          gridTemplateColumns: '1fr 1.4fr',
          gap:                 '80px',
          alignItems:          'start',
        }}>

          {/* LEFT: Info + map */}
          <div>
            <Reveal>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '40px', color: 'var(--charcoal)', marginBottom: '12px' }}>
                Visit <em>Elara</em>
              </h2>
              <div style={{ width: '48px', height: '1px', background: 'var(--gold)', marginBottom: '32px' }} />

              <div style={{ marginBottom: '40px' }}>
                {[
                  { icon: '📍', head: 'Our Address',           body: '24 Riviera Boulevard\nMonte Sereno, CA 95030\nUnited States' },
                  { icon: '📞', head: 'Reservations Hotline',  body: '+1 (800) 452-7700\nInternational: +1 (408) 912-0044' },
                  { icon: '✉',  head: 'Email',                 body: 'stay@elarahotel.com\nconcierge@elarahotel.com' },
                  { icon: '🕐', head: 'Check-in / Check-out',  body: 'Arrival from 3:00 PM\nDeparture by 12:00 PM' },
                  { icon: '🚁', head: 'Transfers',             body: 'Helicopter: 12 min from SFO\nLimousine: 45 min from SFO' },
                ].map(({ icon, head, body }) => (
                  <div key={head} style={{ display: 'flex', gap: '18px', marginBottom: '28px', paddingBottom: '28px', borderBottom: '1px solid var(--beige)' }}>
                    <span style={{ fontSize: '22px', flexShrink: 0, marginTop: '2px' }}>{icon}</span>
                    <div>
                      <p style={{ fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '8px' }}>{head}</p>
                      <p style={{ color: 'var(--slate)', fontSize: '15px', lineHeight: 1.75, fontWeight: 300, whiteSpace: 'pre-line' }}>{body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Map placeholder */}
            <Reveal delay={0.2}>
              <div style={{
                height:   '280px',
                background: 'var(--beige)',
                position: 'relative',
                overflow: 'hidden',
                display:  'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                {/* Grid lines */}
                <div style={{
                  position: 'absolute', inset: 0,
                  backgroundImage: `
                    repeating-linear-gradient(0deg,  rgba(201,168,76,0.06) 0px, transparent 1px, transparent 39px, rgba(201,168,76,0.06) 40px),
                    repeating-linear-gradient(90deg, rgba(201,168,76,0.06) 0px, transparent 1px, transparent 39px, rgba(201,168,76,0.06) 40px)
                  `,
                }} />
                {/* Simulated roads */}
                <div style={{ position: 'absolute', top: '40%', left: 0, right: 0, height: '2px', background: 'rgba(201,168,76,0.18)' }} />
                <div style={{ position: 'absolute', top: '65%', left: 0, right: 0, height: '1px', background: 'rgba(201,168,76,0.1)' }} />
                <div style={{ position: 'absolute', top: 0, bottom: 0, left: '38%', width: '2px', background: 'rgba(201,168,76,0.18)' }} />
                <div style={{ position: 'absolute', top: 0, bottom: 0, left: '62%', width: '1px', background: 'rgba(201,168,76,0.1)' }} />

                {/* Pin */}
                <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', animation: 'float 3s ease-in-out infinite' }}>
                  <div style={{
                    width:        '48px', height: '48px',
                    background:   'var(--gold)',
                    borderRadius: '50% 50% 50% 0',
                    transform:    'rotate(-45deg)',
                    margin:       '0 auto 20px',
                    boxShadow:    'var(--shadow-gold)',
                    display:      'flex',
                    alignItems:   'center',
                    justifyContent: 'center',
                  }}>
                    <span style={{ transform: 'rotate(45deg)', fontSize: '22px' }}>★</span>
                  </div>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: '16px', color: 'var(--charcoal)' }}>Elara Hotel & Spa</p>
                  <p style={{ fontSize: '12px', color: 'var(--mist)', marginTop: '4px' }}>Monte Sereno, California</p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* RIGHT: Form */}
          <Reveal delay={0.15} direction="left">
            {submitted ? (
              <div style={{
                padding:    '80px 60px',
                background: 'var(--charcoal)',
                textAlign:  'center',
                animation:  'fadeUp 0.6s ease',
              }}>
                <div style={{ fontSize: '72px', marginBottom: '28px', animation: 'float 4s ease-in-out infinite' }}>✨</div>
                <p style={{ color: 'var(--gold)', fontSize: '11px', letterSpacing: '4px', textTransform: 'uppercase', marginBottom: '16px' }}>Reservation Received</p>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '42px', color: 'var(--white)', fontWeight: 300, marginBottom: '20px' }}>
                  Thank You
                </h2>
                <div style={{ width: '40px', height: '1px', background: 'var(--gold)', margin: '0 auto 24px' }} />
                <p style={{ color: 'var(--mist)', fontSize: '16px', lineHeight: 1.8, fontWeight: 300, maxWidth: '340px', margin: '0 auto' }}>
                  Your request has been received. Our concierge team will reach out within 2 hours to confirm your stay at Elara.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div style={{
                  background: 'var(--white)',
                  padding:    '60px',
                  boxShadow:  'var(--shadow)',
                }}>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '32px', color: 'var(--charcoal)', marginBottom: '8px' }}>
                    Reservation Request
                  </h2>
                  <p style={{ color: 'var(--mist)', fontSize: '14px', marginBottom: '44px', lineHeight: 1.6 }}>
                    Complete the form below and our team will personally confirm your reservation.
                  </p>

                  {/* Row 1 */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', marginBottom: '32px' }}>
                    <div className="form-group">
                      <label className="form-label">Full Name *</label>
                      <input required className="form-input" placeholder="Your full name" value={form.name} onChange={set('name')} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email Address *</label>
                      <input required type="email" className="form-input" placeholder="your@email.com" value={form.email} onChange={set('email')} />
                    </div>
                  </div>

                  {/* Row 2 */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', marginBottom: '32px' }}>
                    <div className="form-group">
                      <label className="form-label">Phone Number</label>
                      <input type="tel" className="form-input" placeholder="+1 (000) 000-0000" value={form.phone} onChange={set('phone')} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Preferred Room Type</label>
                      <select className="form-input" value={form.room} onChange={set('room')}>
                        <option value="">Select a room type</option>
                        <option value="deluxe">Deluxe Room</option>
                        <option value="suite">Suite</option>
                        <option value="penthouse">The Presidential</option>
                        <option value="honeymoon">Honeymoon Suite</option>
                      </select>
                    </div>
                  </div>

                  {/* Row 3 */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '24px', marginBottom: '32px' }}>
                    <div className="form-group">
                      <label className="form-label">Check-in</label>
                      <input type="date" className="form-input" value={form.checkin} onChange={set('checkin')} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Check-out</label>
                      <input type="date" className="form-input" value={form.checkout} onChange={set('checkout')} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Guests</label>
                      <select className="form-input" value={form.guests} onChange={set('guests')}>
                        {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n} Guest{n > 1 ? 's' : ''}</option>)}
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="form-group" style={{ marginBottom: '44px' }}>
                    <label className="form-label">Special Requests or Message</label>
                    <textarea
                      rows={4}
                      className="form-input"
                      placeholder="Anniversary celebration, dietary requirements, accessibility needs, or any other details..."
                      value={form.message}
                      onChange={set('message')}
                      style={{ resize: 'vertical' }}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    style={{
                      width:          '100%',
                      padding:        '18px',
                      background:     loading ? 'var(--mist)' : 'var(--gold)',
                      color:          'var(--white)',
                      border:         'none',
                      fontSize:       '11px',
                      letterSpacing:  '3px',
                      textTransform:  'uppercase',
                      cursor:         loading ? 'not-allowed' : 'pointer',
                      fontFamily:     'var(--font-body)',
                      fontWeight:     500,
                      transition:     'background 0.3s',
                      display:        'flex',
                      alignItems:     'center',
                      justifyContent: 'center',
                      gap:            '12px',
                    }}
                    onMouseEnter={e => { if (!loading) e.currentTarget.style.background = 'var(--charcoal)'; }}
                    onMouseLeave={e => { if (!loading) e.currentTarget.style.background = 'var(--gold)'; }}
                  >
                    {loading ? (
                      <>
                        <span style={{ width: '16px', height: '16px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.8s linear infinite', display: 'inline-block' }} />
                        Processing…
                      </>
                    ) : 'Submit Reservation Request'}
                  </button>

                  <p style={{ color: 'var(--mist)', fontSize: '12px', textAlign: 'center', marginTop: '20px', lineHeight: 1.6 }}>
                    By submitting, you agree to our privacy policy. No payment is required at this stage.
                  </p>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────────────────────── */}
      <section style={{ background: 'var(--beige)', padding: '100px 60px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <Reveal style={{ marginBottom: '60px' }}>
            <p className="section-label" style={{ marginBottom: '16px' }}>Frequently Asked</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 4vw, 52px)', color: 'var(--charcoal)' }}>
              Questions & <em>Answers</em>
            </h2>
          </Reveal>

          {FAQS.map((faq, i) => <FaqItem key={i} faq={faq} index={i} />)}
        </div>
      </section>

    </div>
  );
}