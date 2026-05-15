import { motion } from 'framer-motion';
import { Gem, Clock, ShoppingCart, ArrowRight } from 'lucide-react';
import { products } from '../data/products';
import { useState, useEffect } from 'react';

const limited = products.filter(p => p.isLimited).slice(0, 3);

function Countdown() {
  const [t, setT] = useState({ h: 47, m: 23, s: 11 });
  useEffect(() => {
    const id = setInterval(() => setT(prev => {
      let { h, m, s } = prev;
      if (--s < 0) { s = 59; if (--m < 0) { m = 59; if (--h < 0) h = 0; } }
      return { h, m, s };
    }), 1000);
    return () => clearInterval(id);
  }, []);
  const pad = n => String(n).padStart(2, '0');
  return (
    <div className="flex items-center gap-2 sm:gap-3">
      {[t.h, t.m, t.s].map((v, i) => (
        <div key={i} className="flex items-center gap-2 sm:gap-3">
          <div className="text-center">
            <div className="glass-card px-3 sm:px-4 py-2 sm:py-3 font-serif font-bold gold-text tabular-nums min-w-[52px] sm:min-w-[60px] text-center" style={{ fontSize: 'clamp(1.4rem, 4vw, 2rem)' }}>
              {pad(v)}
            </div>
            <div className="text-[0.58rem] tracking-[0.15em] uppercase text-[#EDE8DE]/30 mt-1.5">
              {['HRS','MIN','SEC'][i]}
            </div>
          </div>
          {i < 2 && <span className="font-serif text-2xl text-[#D4A337]/45 mb-5">:</span>}
        </div>
      ))}
    </div>
  );
}

export default function LimitedEdition({ onAddToCart }) {
  return (
    <section className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-cover bg-center opacity-8"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=1800&q=80)' }} />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(10,10,15,0.97) 0%, rgba(30,12,5,0.92) 50%, rgba(10,10,15,0.97) 100%)' }} />
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(212,163,55,0.5), transparent)' }} />
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(212,163,55,0.3), transparent)' }} />

      <div className="section-wrap relative">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Gem className="w-4 h-4 text-[#D4A337]" />
              <span className="text-[0.68rem] tracking-[0.32em] uppercase text-[#D4A337] font-semibold">Collector's Vault</span>
            </div>
            <h2 className="section-heading mb-3">Rare &amp; <span className="gold-text">Limited Editions</span></h2>
            <p className="section-subheading max-w-lg">Expressions of extraordinary rarity — once gone, they are gone forever.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:text-right"
          >
            <div className="flex items-center gap-2 mb-3 lg:justify-end">
              <Clock className="w-3.5 h-3.5 text-[#D4A337]/65" />
              <span className="text-[0.68rem] tracking-[0.18em] uppercase text-[#EDE8DE]/38">Allocation Closes In</span>
            </div>
            <Countdown />
          </motion.div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {limited.map((product, idx) => (
            <motion.div
              key={product.id}
              className="group relative overflow-hidden border border-[#D4A337]/18 hover:border-[#D4A337]/50 transition-colors duration-500"
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.14 }}
            >
              {/* Gold corner */}
              <div className="absolute top-0 right-0 w-12 h-12 overflow-hidden z-10">
                <div className="absolute top-0 right-0" style={{ width: 0, height: 0, borderStyle: 'solid', borderWidth: '0 44px 44px 0', borderColor: 'transparent rgba(212,163,55,0.28) transparent transparent' }} />
              </div>

              {/* Image */}
              <div className="relative h-60 sm:h-72 overflow-hidden">
                <img src={product.image} alt={product.name}
                  className="w-full h-full object-cover opacity-65 group-hover:opacity-85 group-hover:scale-106 transition-all duration-700"
                  loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F] via-[#0A0A0F]/25 to-transparent" />

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  <span className="badge-limited">Rare Allocation</span>
                  {!product.inStock && <span className="badge-limited" style={{ background: 'rgba(30,8,12,0.9)' }}>Sold Out</span>}
                </div>

                {/* Rating chip */}
                <div className="absolute bottom-4 right-4 glass-card px-2.5 py-1.5 flex items-center gap-1.5">
                  <span className="text-[#D4A337]">★</span>
                  <span className="text-[0.72rem] font-semibold text-[#EDE8DE]/80">{product.rating}</span>
                </div>
              </div>

              {/* Body */}
              <div className="p-5 sm:p-6 bg-gradient-to-b from-[#0A0A0F] to-[#100C06]">
                <div className="text-[0.62rem] tracking-[0.22em] uppercase text-[#D4A337]/55 mb-2">
                  {product.origin} · {product.age ? `${product.age} Year` : 'Unaged'} · {product.abv}% ABV
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#EDE8DE] mb-2 leading-snug group-hover:text-[#E8BB5A] transition-colors duration-300">
                  {product.name}
                </h3>
                <p className="text-[0.75rem] text-[#EDE8DE]/42 leading-relaxed mb-4 line-clamp-2">{product.description}</p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {product.awards.slice(0, 2).map(a => <span key={a} className="tag-pill">{a}</span>)}
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-serif font-bold gold-text" style={{ fontSize: 'clamp(1.4rem,3vw,1.8rem)' }}>
                      ${product.price.toLocaleString()}
                    </div>
                    <div className="text-[0.62rem] text-[#EDE8DE]/28">{product.volume}</div>
                  </div>
                  <motion.button
                    className={`flex items-center gap-2 text-[0.68rem] tracking-[0.1em] uppercase font-bold px-5 py-3 transition-all duration-300 ${
                      product.inStock
                        ? 'bg-gradient-to-r from-[#BF8E2C] to-[#E8BB5A] text-[#0A0A0F] hover:shadow-[0_0_24px_rgba(212,163,55,0.45)]'
                        : 'border border-[#EDE8DE]/14 text-[#EDE8DE]/28 cursor-not-allowed'
                    }`}
                    onClick={() => product.inStock && onAddToCart(product)}
                    whileTap={product.inStock ? { scale: 0.97 } : {}}
                  >
                    {product.inStock ? <><ShoppingCart className="w-3.5 h-3.5" /> Reserve</> : 'Notify Me'}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-10 sm:mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <a href="#products" className="inline-flex items-center gap-2 text-[0.72rem] tracking-[0.2em] uppercase font-semibold text-[#D4A337]/55 hover:text-[#D4A337] transition-colors duration-300 border-b border-[#D4A337]/20 hover:border-[#D4A337]/55 pb-0.5">
            View Full Rare Collection <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
