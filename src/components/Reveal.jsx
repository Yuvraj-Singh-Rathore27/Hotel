import { useRef, useState, useEffect } from 'react';

export default function Reveal({ children, delay = 0, direction = 'up', style = {}, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const transforms = {
    up:    { hidden: 'translateY(40px)',  visible: 'translateY(0)' },
    down:  { hidden: 'translateY(-40px)', visible: 'translateY(0)' },
    left:  { hidden: 'translateX(40px)',  visible: 'translateX(0)' },
    right: { hidden: 'translateX(-40px)', visible: 'translateX(0)' },
    scale: { hidden: 'scale(0.92)',       visible: 'scale(1)'      },
  };

  const t = transforms[direction] || transforms.up;

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity:    visible ? 1 : 0,
        transform:  visible ? t.visible : t.hidden,
        transition: `opacity 0.85s cubic-bezier(0.16,1,0.3,1) ${delay}s,
                     transform 0.85s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}