import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '../data/products';

export default function Testimonials() {
  return (
    <section className="py-20 sm:py-28 relative">
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 0%, rgba(30,12,5,0.25) 50%, transparent 100%)' }} />

      <div className="section-wrap relative">
        <motion.div className="text-center mb-10 sm:mb-14" initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}>
          <div className="section-label mb-4">Connoisseur Reviews</div>
          <h2 className="section-heading mb-4">Voices of <span className="gold-text">Excellence</span></h2>
          <p className="section-subheading max-w-xl mx-auto">Trusted by collectors, sommeliers, and discerning enthusiasts worldwide</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.id}
              className="glass-card glass-card-hover p-6 sm:p-7 flex flex-col relative"
              initial={{ opacity:0, y:28 }}
              whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }}
              transition={{ delay: idx * 0.11 }}
            >
              <div className="absolute top-0 left-0 right-0 h-px" style={{ background:'linear-gradient(90deg,transparent,rgba(212,163,55,0.3),transparent)' }} />
              <Quote className="w-7 h-7 text-[#D4A337]/25 mb-4" />
              <div className="flex gap-0.5 mb-4">
                {[...Array(t.rating)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 text-[#D4A337] fill-[#D4A337]" />)}
              </div>
              <p className="text-[0.8rem] sm:text-[0.82rem] text-[#EDE8DE]/58 italic leading-relaxed mb-6 flex-1">"{t.text}"</p>
              <div className="flex items-center gap-3 pt-4 border-t border-[#D4A337]/12">
                <img src={t.avatar} alt={t.name} className="w-11 h-11 rounded-full object-cover border border-[#D4A337]/28" loading="lazy" />
                <div>
                  <div className="font-serif text-[0.9rem] font-semibold text-[#EDE8DE]">{t.name}</div>
                  <div className="text-[0.62rem] tracking-[0.1em] uppercase text-[#D4A337]/55">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust strip */}
        <motion.div
          className="flex flex-wrap justify-center gap-8 sm:gap-16 mt-14 sm:mt-16 pt-10 sm:pt-12 border-t border-[#D4A337]/12"
          initial={{ opacity:0 }} whileInView={{ opacity:1 }} viewport={{ once:true }} transition={{ delay:0.3 }}
        >
          {[
            { label:'Verified Authentic', desc:'100% Genuine Bottles' },
            { label:'Expert Curated', desc:'Master Distillers & Sommeliers' },
            { label:'Secure Delivery', desc:'Temperature-Controlled Shipping' },
            { label:'Licensed Retailer', desc:'Fully Compliant Operation' },
          ].map(b => (
            <div key={b.label} className="text-center">
              <div className="text-[0.7rem] tracking-[0.18em] uppercase text-[#D4A337] font-semibold mb-1">{b.label}</div>
              <div className="text-[0.68rem] text-[#EDE8DE]/30">{b.desc}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
