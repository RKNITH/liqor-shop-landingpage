import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { categories } from '../data/products';

const categoryImages = {
  whisky:  'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=600&q=85',
  wine:    'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&q=85',
  rum:     'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&q=85',
  gin:     'https://images.unsplash.com/photo-1558642891-54be180ea339?w=600&q=85',
  vodka:   'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=600&q=85',
  tequila: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=600&q=85',
  cognac:  'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=85',
  beer:    'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=600&q=85',
  limited: 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=600&q=85',
  gifts:   'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&q=85',
};

export default function Categories() {
  return (
    <section id="categories" className="py-20 sm:py-28 relative">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(122,16,32,0.1) 0%, transparent 60%)' }} />

      <div className="section-wrap relative">
        {/* Header */}
        <motion.div
          className="text-center mb-10 sm:mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="section-label mb-4">Explore Our Collection</div>
          <h2 className="section-heading mb-4">Spirit <span className="gold-text">Categories</span></h2>
          <p className="section-subheading max-w-xl mx-auto">
            Over 320 premium brands across every major spirit category, authenticated and curated by our experts.
          </p>
        </motion.div>

        {/* Grid — 2 cols mobile, 3 md, 5 xl */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
          {categories.map((cat, idx) => (
            <motion.a
              key={cat.id}
              href="#products"
              className="group relative overflow-hidden cursor-pointer block"
              style={{ aspectRatio: '3/4' }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ delay: idx * 0.07, duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
            >
              {/* BG */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${categoryImages[cat.id]})` }}
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F]/95 via-[#0A0A0F]/35 to-[#0A0A0F]/15 group-hover:from-[#0A0A0F]/90 group-hover:via-[rgba(122,16,32,0.35)] transition-all duration-500" />
              {/* Border glow on hover */}
              <div className="absolute inset-0 border border-transparent group-hover:border-[#D4A337]/38 transition-colors duration-500" />
              {/* Top shimmer */}
              <div className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: 'linear-gradient(90deg, transparent, #D4A337, transparent)' }} />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-5">
                <div className="text-2xl sm:text-3xl mb-2 transition-transform duration-300 group-hover:scale-110 origin-left">{cat.icon}</div>
                <h3 className="font-serif text-base sm:text-lg font-semibold text-[#EDE8DE] group-hover:text-[#E8BB5A] transition-colors duration-300 leading-tight mb-0.5">
                  {cat.name}
                </h3>
                <div className="text-[0.6rem] tracking-[0.15em] uppercase text-[#EDE8DE]/35 group-hover:text-[#D4A337]/55 transition-colors duration-300">
                  {cat.subcategories.length} styles
                </div>

                {/* Explore arrow */}
                <motion.div
                  className="flex items-center gap-1 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <span className="text-[0.6rem] tracking-[0.12em] uppercase text-[#D4A337] font-semibold">Explore</span>
                  <ArrowRight className="w-3 h-3 text-[#D4A337]" />
                </motion.div>
              </div>

              {/* Hover shimmer */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 shimmer-effect" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
