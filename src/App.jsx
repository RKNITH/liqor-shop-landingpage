import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import AgeVerification    from './components/AgeVerification';
import Navbar             from './components/Navbar';
import Hero               from './components/Hero';
import Categories         from './components/Categories';
import StatsSection       from './components/StatsSection';
import BestSellers        from './components/BestSellers';
import LimitedEdition     from './components/LimitedEdition';
import SpiritFinder       from './components/SpiritFinder';
import Products           from './components/Products';
import OccasionGifts      from './components/OccasionGifts';
import CocktailRecipes    from './components/CocktailRecipes';
import DistilleryStories  from './components/DistilleryStories';
import Membership         from './components/Membership';
import Testimonials       from './components/Testimonials';
import FAQ                from './components/FAQ';
import ResponsibleDrinking from './components/ResponsibleDrinking';
import Newsletter         from './components/Newsletter';
import CartDrawer         from './components/CartDrawer';
import Footer             from './components/Footer';

export default function App() {
  const [ageVerified, setAgeVerified] = useState(false);
  const [cartOpen,    setCartOpen]    = useState(false);
  const [cart,        setCart]        = useState([]);
  const [wishlist,    setWishlist]    = useState([]);
  const [toast,       setToast]       = useState(null);

  useEffect(() => {
    if (sessionStorage.getItem('elixir_age_ok')) setAgeVerified(true);
  }, []);

  const showToast = (msg, type = 'add') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2600);
  };

  const handleVerified = () => {
    sessionStorage.setItem('elixir_age_ok', '1');
    setAgeVerified(true);
  };

  const handleAddToCart = (product) => {
    setCart(prev => {
      const ex = prev.find(i => i.id === product.id);
      return ex
        ? prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
        : [...prev, { ...product, qty: 1 }];
    });
    showToast(`${product.name} added to cart`, 'add');
  };

  const handleUpdateQty = (id, qty) => {
    if (qty < 1) { handleRemove(id); return; }
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty } : i));
  };

  const handleRemove = (id) => setCart(prev => prev.filter(i => i.id !== id));

  const handleWishlist = (product) => {
    setWishlist(prev => {
      const exists = prev.some(i => i.id === product.id);
      showToast(
        exists ? `${product.name} removed from wishlist` : `${product.name} saved to wishlist`,
        exists ? 'remove' : 'wish'
      );
      return exists ? prev.filter(i => i.id !== product.id) : [...prev, product];
    });
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <>
      <AnimatePresence>
        {!ageVerified && <AgeVerification onVerified={handleVerified} />}
      </AnimatePresence>

      {ageVerified && (
        <div className="min-h-screen" style={{ background: '#0A0A0F', color: '#EDE8DE' }}>
          <Navbar
            cartCount={cartCount}
            wishlistCount={wishlist.length}
            onCartClick={() => setCartOpen(true)}
          />

          <main>
            <Hero />
            <Categories />
            <StatsSection />
            <BestSellers
              onAddToCart={handleAddToCart}
              cart={cart}
              wishlist={wishlist}
              onWishlist={handleWishlist}
            />
            <LimitedEdition onAddToCart={handleAddToCart} />
            <SpiritFinder   onAddToCart={handleAddToCart} />
            <Products
              onAddToCart={handleAddToCart}
              cart={cart}
              wishlist={wishlist}
              onWishlist={handleWishlist}
            />
            <OccasionGifts />
            <CocktailRecipes />
            <DistilleryStories />
            <Membership />
            <Testimonials />
            <FAQ />
            <ResponsibleDrinking />
            <Newsletter />
          </main>

          <Footer />

          <CartDrawer
            isOpen={cartOpen}
            onClose={() => setCartOpen(false)}
            cart={cart}
            onUpdateQty={handleUpdateQty}
            onRemove={handleRemove}
          />

          {/* Toast */}
          <AnimatePresence>
            {toast && (
              <motion.div
                className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[200] flex items-center gap-3 px-5 py-3.5 shadow-[0_8px_40px_rgba(0,0,0,0.7)]"
                style={{
                  background: 'rgba(18,14,8,0.95)',
                  backdropFilter: 'blur(24px)',
                  border: '1px solid rgba(212,163,55,0.3)',
                  maxWidth: '90vw',
                }}
                initial={{ opacity: 0, y: 24, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.96 }}
                transition={{ duration: 0.3 }}
              >
                <div className="w-2 h-2 rounded-full shrink-0"
                  style={{ background: toast.type === 'remove' ? '#9B1E30' : '#D4A337' }} />
                <span className="text-[0.78rem] text-[#EDE8DE]/80 font-body tracking-[0.04em] whitespace-nowrap">
                  {toast.msg}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </>
  );
}
