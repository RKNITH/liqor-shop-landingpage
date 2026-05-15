import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Heart, Search, Menu, X, ChevronDown } from 'lucide-react';

const navLinks = [
  { label: 'Whiskey', href: '#products', sub: ['Single Malt', 'Bourbon', 'Scotch', 'Irish', 'Japanese'] },
  { label: 'Wine', href: '#products', sub: ['Red Wine', 'White Wine', 'Champagne', 'Sparkling'] },
  { label: 'Gin & Vodka', href: '#products', sub: ['Craft Gin', 'London Dry', 'Premium Vodka'] },
  { label: 'Rum & Tequila', href: '#products', sub: ['Dark Rum', 'Spiced Rum', 'Añejo', 'Mezcal'] },
  { label: 'Cognac', href: '#products', sub: ['XO', 'VSOP', 'VS', 'Brandy'] },
  { label: 'Gift Sets', href: '#gifts', sub: [] },
  { label: 'Recipes', href: '#cocktails', sub: [] },
  { label: 'About', href: '#about', sub: [] },
];

export default function Navbar({ cartCount, wishlistCount, onCartClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change / scroll
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0A0A0F]/96 backdrop-blur-2xl border-b border-[#D4A337]/18 py-3 shadow-[0_4px_40px_rgba(0,0,0,0.6)]'
          : 'bg-transparent py-5'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
    >
      <div className="section-wrap flex items-center justify-between">

        {/* ── LOGO ─────────────────────────────── */}
        <motion.a href="#hero" className="flex items-center gap-3 group shrink-0" whileHover={{ scale: 1.02 }}>
          <div className="w-9 h-9 sm:w-10 sm:h-10 border border-[#D4A337]/55 flex items-center justify-center rotate-45 group-hover:border-[#D4A337] group-hover:shadow-[0_0_14px_rgba(212,163,55,0.3)] transition-all duration-300">
            <span className="-rotate-45 text-[#D4A337] text-base sm:text-lg font-serif font-bold leading-none">E</span>
          </div>
          <div className="leading-none">
            <div className="font-serif text-xl sm:text-2xl font-bold gold-text tracking-[0.18em]">ELIXIR</div>
            <div className="text-[0.55rem] tracking-[0.38em] text-[#D4A337]/50 uppercase font-body mt-0.5">Premium Spirits</div>
          </div>
        </motion.a>

        {/* ── DESKTOP NAV ──────────────────────── */}
        <div className="hidden xl:flex items-center gap-7">
          {navLinks.map((link) => (
            <div
              key={link.label}
              className="relative group"
              onMouseEnter={() => setActiveDropdown(link.label)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <a
                href={link.href}
                className="text-[0.7rem] tracking-[0.14em] uppercase text-[#EDE8DE]/60 hover:text-[#D4A337] transition-colors duration-300 flex items-center gap-1 font-medium py-1"
              >
                {link.label}
                {link.sub.length > 0 && <ChevronDown className="w-3 h-3 opacity-60 group-hover:opacity-100 transition-opacity" />}
              </a>
              <div className="absolute bottom-0 left-0 w-0 h-px bg-[#D4A337] group-hover:w-full transition-all duration-350" />

              {link.sub.length > 0 && activeDropdown === link.label && (
                <motion.div
                  className="absolute top-full left-0 mt-3 w-44 glass-card py-2 z-50 shadow-[0_16px_40px_rgba(0,0,0,0.7)]"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  {link.sub.map((sub) => (
                    <a
                      key={sub}
                      href={link.href}
                      className="block px-4 py-2.5 text-[0.72rem] tracking-[0.08em] text-[#EDE8DE]/55 hover:text-[#D4A337] hover:bg-[#D4A337]/6 transition-all duration-200 font-medium"
                    >
                      {sub}
                    </a>
                  ))}
                </motion.div>
              )}
            </div>
          ))}
        </div>

        {/* ── ACTIONS ──────────────────────────── */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button className="hidden md:flex w-9 h-9 items-center justify-center text-[#EDE8DE]/50 hover:text-[#D4A337] transition-colors duration-300">
            <Search className="w-4 h-4" />
          </button>

          <button className="relative w-9 h-9 flex items-center justify-center text-[#EDE8DE]/50 hover:text-[#D4A337] transition-colors duration-300">
            <Heart className="w-4 h-4" />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#7A1020] text-[#F5DEB3] text-[0.5rem] font-bold rounded-full flex items-center justify-center">{wishlistCount}</span>
            )}
          </button>

          <motion.button
            onClick={onCartClick}
            className="btn-primary py-2.5 px-4 sm:px-5 text-[0.65rem] flex items-center gap-2"
            whileTap={{ scale: 0.97 }}
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span className="w-5 h-5 bg-[#0A0A0F]/40 text-[#EDE8DE] text-[0.55rem] font-bold rounded-full flex items-center justify-center">{cartCount}</span>
            )}
          </motion.button>

          <button
            className="xl:hidden w-9 h-9 flex items-center justify-center text-[#EDE8DE]/60 hover:text-[#D4A337] transition-colors duration-300"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* ── MOBILE MENU ──────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="xl:hidden fixed inset-0 top-[60px] bg-[#0A0A0F]/98 backdrop-blur-2xl z-40 overflow-y-auto"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="section-wrap py-8 space-y-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  className="flex items-center justify-between py-4 border-b border-[#D4A337]/10 text-base font-medium text-[#EDE8DE]/75 hover:text-[#D4A337] transition-colors duration-300 group"
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <span className="tracking-wide">{link.label}</span>
                  {link.sub.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {link.sub.slice(0, 2).map(s => (
                        <span key={s} className="text-[0.6rem] tracking-[0.08em] text-[#D4A337]/40 uppercase">{s}</span>
                      ))}
                    </div>
                  )}
                </motion.a>
              ))}
              <div className="pt-6 grid grid-cols-2 gap-3">
                <a href="#membership" onClick={() => setMenuOpen(false)} className="btn-primary py-3 text-[0.65rem] justify-center">Join Club</a>
                <a href="#products" onClick={() => setMenuOpen(false)} className="btn-outline py-3 text-[0.65rem] justify-center">Shop Now</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
