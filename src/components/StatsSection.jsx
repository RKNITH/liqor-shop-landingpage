import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { stats } from '../data/products';

function Counter({ target, suffix, duration = 2.2 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  useEffect(() => {
    if (!inView) return;
    const steps = 70;
    const inc = target / steps;
    let cur = 0;
    const timer = setInterval(() => {
      cur = Math.min(cur + inc, target);
      setCount(cur);
      if (cur >= target) clearInterval(timer);
    }, (duration * 1000) / steps);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  const display = target % 1 === 0 ? Math.floor(count).toLocaleString() : count.toFixed(1);
  return <span ref={ref}>{display}{suffix}</span>;
}

export default function StatsSection() {
  return (
    <section className="py-20 sm:py-24 relative overflow-hidden">
      {/* Rich background */}
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(135deg, rgba(122,16,32,0.14) 0%, rgba(212,163,55,0.04) 50%, rgba(122,16,32,0.14) 100%)',
      }} />
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(212,163,55,0.4), transparent)' }} />
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(212,163,55,0.4), transparent)' }} />

      {/* Animated scan lines */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute h-px left-0 right-0 pointer-events-none"
          style={{ top: `${20 + i * 20}%`, background: 'linear-gradient(90deg, transparent, rgba(212,163,55,0.12), transparent)' }}
          animate={{ x: ['-100%', '100%'] }}
          transition={{ duration: 9 + i * 2, repeat: Infinity, ease: 'linear', delay: i * 1.8 }}
        />
      ))}

      <div className="section-wrap relative">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 lg:gap-16">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.14, duration: 0.7 }}
            >
              <div className="font-serif font-bold gold-text leading-none mb-3" style={{ fontSize: 'clamp(2.4rem, 6vw, 4rem)' }}>
                <Counter target={stat.number} suffix={stat.suffix} />
              </div>
              <div className="w-8 h-px mx-auto mb-3" style={{ background: 'linear-gradient(90deg, transparent, #D4A337, transparent)' }} />
              <div className="text-[0.7rem] tracking-[0.22em] uppercase text-[#EDE8DE]/42">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
