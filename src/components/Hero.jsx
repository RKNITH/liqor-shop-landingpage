import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { ChevronDown, Star, ArrowRight } from 'lucide-react';

const heroImages = [
  'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=1800&q=90',
  'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=1800&q=90',
  'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=1800&q=90',
];

export default function Hero() {
  const ref = useRef(null);
  const [currentImg, setCurrentImg] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const opacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  useEffect(() => {
    const t = setInterval(() => setCurrentImg(p => (p + 1) % heroImages.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section ref={ref} id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* BG images with parallax */}
      <motion.div className="absolute inset-0" style={{ y }}>
        {heroImages.map((img, i) => (
          <motion.div
            key={img}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${img})` }}
            animate={{ opacity: i === currentImg ? 1 : 0 }}
            transition={{ duration: 1.8, ease: 'easeInOut' }}
          />
        ))}
        {/* Multi-layer overlay for rich depth */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(10,10,15,0.88) 0%, rgba(10,10,15,0.4) 50%, rgba(10,10,15,0.78) 100%)' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(10,10,15,1) 0%, rgba(10,10,15,0.1) 40%, rgba(10,10,15,0.05) 100%)' }} />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 70% 40%, rgba(122,16,32,0.22) 0%, transparent 60%)' }} />
        <div className="noise-overlay" />
      </motion.div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(16)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${5 + (i * 6.1) % 90}%`,
              bottom: 0,
              width: `${2 + (i % 3)}px`,
              height: `${2 + (i % 3)}px`,
              animationDelay: `${(i * 0.8) % 9}s`,
              animationDuration: `${8 + (i * 0.4) % 6}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 section-wrap text-center w-full py-28 sm:py-32"
        style={{ opacity }}
      >
        {/* Pre-label */}
        <motion.div
          className="flex items-center justify-center gap-3 mb-6 sm:mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <div className="h-px w-10 sm:w-16 bg-gradient-to-r from-transparent to-[#D4A337]" />
          <span className="text-[0.65rem] sm:text-[0.7rem] tracking-[0.38em] uppercase text-[#D4A337] font-semibold font-body">
            Est. 1887 · Mayfair, London
          </span>
          <div className="h-px w-10 sm:w-16 bg-gradient-to-l from-transparent to-[#D4A337]" />
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          className="font-serif font-bold leading-[1.06] text-[#EDE8DE] mb-5 sm:mb-6 tracking-tight"
          style={{ fontSize: 'clamp(2.6rem, 8vw, 6.5rem)' }}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1.1, ease: [0.4, 0, 0.2, 1] }}
        >
          Rare Spirits.{' '}
          <span className="gold-text italic">Exceptional</span>
          <br />
          Taste. Delivered.
        </motion.h1>

        {/* Tagline */}
        <motion.p
          className="font-sans font-light italic text-[#EDE8DE]/52 max-w-2xl mx-auto leading-relaxed mb-10 sm:mb-12 px-4"
          style={{ fontSize: 'clamp(1rem, 2.2vw, 1.3rem)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.9 }}
        >
          Curated from the world's most celebrated distilleries and vineyards.
          Every bottle tells a story of artisanship, terroir, and time.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-14 sm:mb-16 px-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95, duration: 0.9 }}
        >
          <a href="#products" className="btn-primary w-full sm:w-auto text-[0.72rem] py-4 px-8">
            <Star className="w-3.5 h-3.5 fill-current" />
            Shop Premium Collection
          </a>
          <a href="#categories" className="btn-outline w-full sm:w-auto text-[0.72rem] py-4 px-8">
            Explore Categories
          </a>
          <a
            href="#membership"
            className="hidden sm:flex items-center gap-2 text-[0.7rem] tracking-[0.16em] uppercase text-[#EDE8DE]/50 hover:text-[#D4A337] transition-colors duration-300 font-semibold"
          >
            Join Whisky Club <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="flex flex-wrap justify-center gap-8 sm:gap-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.9 }}
        >
          {[
            { n: '48K+', label: 'Bottles Delivered' },
            { n: '320+', label: 'Premium Brands' },
            { n: '67', label: 'Countries Sourced' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-serif text-2xl sm:text-3xl font-bold gold-text mb-1">{stat.n}</div>
              <div className="text-[0.65rem] tracking-[0.22em] uppercase text-[#EDE8DE]/35 font-body">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
      >
        <span className="text-[0.58rem] tracking-[0.4em] uppercase text-[#EDE8DE]/25">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <ChevronDown className="w-4 h-4 text-[#D4A337]/50" />
        </motion.div>
      </motion.div>

      {/* Image dots */}
      <div className="absolute bottom-8 right-5 sm:right-8 flex gap-2">
        {heroImages.map((_, i) => (
          <button
            key={i}
            className={`h-1.5 rounded-full transition-all duration-500 ${i === currentImg ? 'w-6 bg-[#D4A337]' : 'w-1.5 bg-[#EDE8DE]/20'}`}
            onClick={() => setCurrentImg(i)}
          />
        ))}
      </div>
    </section>
  );
}
