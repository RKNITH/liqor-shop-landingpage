import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Award, Star, MapPin, Droplets, Clock } from 'lucide-react';
import { useState } from 'react';

function FlavorBar({ label, value }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-[0.62rem] tracking-[0.1em] uppercase text-[#EDE8DE]/38 w-12 shrink-0">{label}</span>
      <div className="flex-1 h-1.5 bg-[#EDE8DE]/8 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: 'linear-gradient(90deg, #8B6914, #E8BB5A)' }}
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: 'easeOut', delay: 0.2 }}
        />
      </div>
      <span className="text-[0.6rem] text-[#D4A337]/55 w-6 text-right">{value}</span>
    </div>
  );
}

export default function ProductCard({ product, onAddToCart, onWishlist, inWishlist }) {
  const [showNotes, setShowNotes] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    if (!product.inStock) return;
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <motion.div
      className="glass-card glass-card-hover flex flex-col overflow-hidden group h-full"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35, ease: [0.4,0,0.2,1] }}
    >
      {/* Top accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4A337]/35 to-transparent" />

      {/* Badges */}
      <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
        {product.badge === 'limited'    && <span className="badge-limited">LIMITED</span>}
        {product.badge === 'bestseller' && <span className="badge-new">BESTSELLER</span>}
        {product.isNew && !product.badge && <span className="badge-new">NEW</span>}
        {!product.inStock && (
          <span className="bg-[#1A1208]/90 border border-[#EDE8DE]/18 text-[#EDE8DE]/45 text-[0.58rem] font-bold tracking-[0.1em] uppercase px-2 py-0.5">SOLD OUT</span>
        )}
      </div>

      {/* Wishlist */}
      <button
        className={`absolute top-3 right-3 z-10 w-9 h-9 flex items-center justify-center border transition-all duration-300 ${
          inWishlist
            ? 'border-[#D4A337] bg-[#D4A337]/18 text-[#D4A337]'
            : 'border-[#EDE8DE]/18 text-[#EDE8DE]/35 hover:border-[#D4A337]/50 hover:text-[#D4A337]'
        }`}
        onClick={() => onWishlist(product)}
        aria-label="Toggle wishlist"
      >
        <Heart className="w-4 h-4" fill={inWishlist ? 'currentColor' : 'none'} />
      </button>

      {/* Image */}
      <div className="relative h-52 sm:h-56 overflow-hidden bg-gradient-to-b from-[#18120A] to-[#0A0A0F] flex items-center justify-center">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover opacity-75 group-hover:opacity-95 group-hover:scale-105 transition-all duration-700"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F]/85 via-transparent to-transparent" />
        {/* ABV chip */}
        <div className="absolute bottom-3 right-3 glass-card px-2.5 py-1.5 flex items-center gap-1.5">
          <Droplets className="w-3 h-3 text-[#D4A337]" />
          <span className="text-[0.65rem] font-semibold text-[#D4A337]">{product.abv}% ABV</span>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1 gap-3">

        {/* Origin row */}
        <div className="flex items-center gap-2 flex-wrap">
          <MapPin className="w-3 h-3 text-[#D4A337]/55 shrink-0" />
          <span className="text-[0.62rem] tracking-[0.12em] uppercase text-[#EDE8DE]/38">
            {product.origin}{product.region ? ` · ${product.region}` : ''}
          </span>
          {product.age && (
            <>
              <span className="text-[#EDE8DE]/18">·</span>
              <Clock className="w-3 h-3 text-[#D4A337]/55" />
              <span className="text-[0.62rem] tracking-[0.1em] uppercase text-[#EDE8DE]/38">{product.age} Yr</span>
            </>
          )}
        </div>

        {/* Name */}
        <div>
          <h3 className="font-serif text-[1.1rem] sm:text-[1.15rem] font-semibold text-[#EDE8DE] leading-snug group-hover:text-[#E8BB5A] transition-colors duration-300">
            {product.name}
          </h3>
          <p className="text-[0.65rem] tracking-[0.1em] uppercase text-[#D4A337]/55 mt-0.5">{product.distillery}</p>
        </div>

        {/* Stars */}
        <div className="flex items-center gap-2">
          <div className="flex gap-0.5">
            {[1,2,3,4,5].map(s => (
              <Star key={s} className={`w-3.5 h-3.5 ${s <= Math.round(product.rating) ? 'text-[#D4A337] fill-[#D4A337]' : 'text-[#EDE8DE]/18'}`} />
            ))}
          </div>
          <span className="text-[0.72rem] font-semibold text-[#D4A337]">{product.rating}</span>
          <span className="text-[0.65rem] text-[#EDE8DE]/30">({product.reviews.toLocaleString()})</span>
        </div>

        {/* Award */}
        {product.awards.length > 0 && (
          <div className="flex items-start gap-2">
            <Award className="w-3.5 h-3.5 text-[#D4A337]/60 mt-0.5 shrink-0" />
            <span className="text-[0.68rem] text-[#EDE8DE]/42 leading-snug">{product.awards[0]}</span>
          </div>
        )}

        {/* Description */}
        <p className="text-[0.75rem] text-[#EDE8DE]/48 leading-relaxed line-clamp-2 flex-1">
          {product.description}
        </p>

        {/* Tasting notes toggle */}
        <button
          className="text-[0.65rem] tracking-[0.14em] uppercase text-[#D4A337]/55 hover:text-[#D4A337] transition-colors duration-300 text-left flex items-center gap-1 font-semibold"
          onClick={() => setShowNotes(!showNotes)}
        >
          {showNotes ? '− Hide' : '+ View'} Tasting Notes
        </button>

        {showNotes && (
          <motion.div
            className="space-y-3 border-t border-[#D4A337]/12 pt-3"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
          >
            {Object.entries(product.tastingNotes).map(([k, v]) => (
              <div key={k}>
                <span className="text-[0.62rem] tracking-[0.18em] uppercase text-[#D4A337]/65 font-semibold">{k}: </span>
                <span className="text-[0.72rem] text-[#EDE8DE]/52 italic">{v}</span>
              </div>
            ))}
            <div className="pt-2 space-y-2">
              {Object.entries(product.flavors).slice(0, 4).map(([k, v]) => (
                <FlavorBar key={k} label={k} value={v} />
              ))}
            </div>
          </motion.div>
        )}

        {/* Price + CTA */}
        <div className="flex items-center justify-between pt-3 border-t border-[#D4A337]/12 mt-auto">
          <div>
            <div className="font-serif text-xl sm:text-2xl font-bold gold-text">${product.price.toFixed(2)}</div>
            {product.originalPrice && (
              <div className="text-[0.65rem] text-[#EDE8DE]/28 line-through">${product.originalPrice.toFixed(2)}</div>
            )}
            <div className="text-[0.6rem] text-[#EDE8DE]/28">{product.volume}</div>
          </div>

          <motion.button
            className={`flex items-center gap-2 text-[0.65rem] tracking-[0.1em] uppercase font-bold px-4 py-3 border transition-all duration-300 ${
              !product.inStock
                ? 'border-[#EDE8DE]/12 text-[#EDE8DE]/22 cursor-not-allowed'
                : added
                  ? 'border-[#D4A337] bg-[#D4A337] text-[#0A0A0F]'
                  : 'border-[#D4A337]/50 text-[#D4A337] hover:bg-[#D4A337] hover:text-[#0A0A0F]'
            }`}
            onClick={handleAdd}
            disabled={!product.inStock}
            whileTap={product.inStock ? { scale: 0.96 } : {}}
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            {!product.inStock ? 'Notify' : added ? 'Added!' : 'Add'}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
