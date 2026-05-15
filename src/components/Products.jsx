import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, X } from 'lucide-react';
import ProductCard from './ProductCard';
import { products } from '../data/products';

const tabs = [
  { id: 'all', label: 'All Spirits' },
  { id: 'whisky', label: 'Whisky' },
  { id: 'wine', label: 'Wine' },
  { id: 'rum', label: 'Rum' },
  { id: 'gin', label: 'Gin' },
  { id: 'tequila', label: 'Tequila' },
  { id: 'vodka', label: 'Vodka' },
  { id: 'cognac', label: 'Cognac' },
];

const sortOptions = [
  { id: 'featured',   label: 'Featured' },
  { id: 'price-asc',  label: 'Price: Low → High' },
  { id: 'price-desc', label: 'Price: High → Low' },
  { id: 'rating',     label: 'Highest Rated' },
  { id: 'new',        label: 'Newest First' },
];

export default function Products({ onAddToCart, cart, wishlist, onWishlist }) {
  const [activeTab, setActiveTab] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  let filtered = activeTab === 'all' ? products : products.filter(p => p.category === activeTab);
  if (sortBy === 'price-asc')  filtered = [...filtered].sort((a,b) => a.price - b.price);
  if (sortBy === 'price-desc') filtered = [...filtered].sort((a,b) => b.price - a.price);
  if (sortBy === 'rating')     filtered = [...filtered].sort((a,b) => b.rating - a.rating);
  if (sortBy === 'new')        filtered = [...filtered].sort((a,b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));

  return (
    <section id="products" className="py-20 sm:py-28 relative">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 20%, rgba(122,16,32,0.07) 0%, transparent 65%)' }} />

      <div className="section-wrap relative">
        {/* Header */}
        <motion.div
          className="text-center mb-10 sm:mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="section-label mb-4">Curated Collection</div>
          <h2 className="section-heading mb-4">Premium <span className="gold-text">Selections</span></h2>
          <p className="section-subheading max-w-xl mx-auto">
            Every bottle authenticated and personally selected by our panel of master distillers and sommeliers
          </p>
        </motion.div>

        {/* Filter bar — scrollable on mobile */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {tabs.map(tab => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`shrink-0 text-[0.68rem] tracking-[0.14em] uppercase font-semibold px-4 py-2.5 border transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'border-[#D4A337] bg-[#D4A337] text-[#0A0A0F]'
                    : 'border-[#EDE8DE]/14 text-[#EDE8DE]/48 hover:border-[#D4A337]/45 hover:text-[#D4A337]'
                }`}
                whileTap={{ scale: 0.97 }}
              >
                {tab.label}
              </motion.button>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <SlidersHorizontal className="w-4 h-4 text-[#D4A337]/55" />
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="bg-[#18120A] border border-[#D4A337]/22 text-[#EDE8DE]/60 text-[0.68rem] tracking-[0.08em] px-3 py-2.5 focus:outline-none focus:border-[#D4A337]/50 cursor-pointer rounded-none"
            >
              {sortOptions.map(o => <option key={o.id} value={o.id}>{o.label}</option>)}
            </select>
          </div>
        </div>

        {/* Count + clear */}
        <div className="flex items-center justify-between mb-6">
          <span className="text-[0.68rem] tracking-[0.12em] uppercase text-[#EDE8DE]/30">
            {filtered.length} expression{filtered.length !== 1 ? 's' : ''}
          </span>
          {activeTab !== 'all' && (
            <button
              onClick={() => setActiveTab('all')}
              className="flex items-center gap-1 text-[0.68rem] tracking-[0.08em] text-[#D4A337]/55 hover:text-[#D4A337] transition-colors"
            >
              <X className="w-3 h-3" /> Clear filter
            </button>
          )}
        </div>

        {/* Product grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab + sortBy}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {filtered.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.055, duration: 0.5 }}
                className="flex"
              >
                <ProductCard
                  product={product}
                  onAddToCart={onAddToCart}
                  onWishlist={onWishlist}
                  inWishlist={wishlist.some(w => w.id === product.id)}
                />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Load more */}
        <div className="text-center mt-12 sm:mt-16">
          <button className="btn-outline text-[0.7rem]">
            View Full Collection — 320+ Bottles
          </button>
        </div>
      </div>

      <style>{`.no-scrollbar::-webkit-scrollbar{display:none}.no-scrollbar{-ms-overflow-style:none;scrollbar-width:none}`}</style>
    </section>
  );
}
