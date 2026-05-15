import { motion } from 'framer-motion';
import { TrendingUp, Sparkles, ArrowRight } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from './ProductCard';

const bestsellers = products.filter(p => p.isBestseller).slice(0, 4);
const newArrivals  = products.filter(p => p.isNew).slice(0, 4);

function ShelfRow({ icon: Icon, label, heading, goldWord, items, onAddToCart, wishlist, onWishlist }) {
  return (
    <section className="py-20 sm:py-24 relative">
      <div className="section-wrap">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2 mb-3">
              <Icon className="w-4 h-4 text-[#D4A337]" />
              <span className="text-[0.68rem] tracking-[0.32em] uppercase text-[#D4A337] font-semibold">{label}</span>
            </div>
            <h2 className="section-heading">
              {heading} <span className="gold-text">{goldWord}</span>
            </h2>
          </motion.div>

          <motion.a
            href="#products"
            className="flex items-center gap-2 text-[0.7rem] tracking-[0.18em] uppercase font-semibold text-[#D4A337]/55 hover:text-[#D4A337] transition-colors duration-300 shrink-0"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            whileHover={{ x: 4 }}
          >
            View All <ArrowRight className="w-3.5 h-3.5" />
          </motion.a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {items.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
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
        </div>
      </div>
    </section>
  );
}

export default function BestSellers({ onAddToCart, cart, wishlist, onWishlist }) {
  return (
    <>
      <ShelfRow
        icon={TrendingUp} label="Top Shelf" heading="Best" goldWord="Sellers"
        items={bestsellers} onAddToCart={onAddToCart} wishlist={wishlist} onWishlist={onWishlist}
      />
      <ShelfRow
        icon={Sparkles} label="Just Arrived" heading="New" goldWord="Arrivals"
        items={newArrivals} onAddToCart={onAddToCart} wishlist={wishlist} onWishlist={onWishlist}
      />
    </>
  );
}
