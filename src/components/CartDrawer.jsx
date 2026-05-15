import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart, Trash2, Plus, Minus, ArrowRight, Package } from 'lucide-react';

export default function CartDrawer({ isOpen, onClose, cart, onUpdateQty, onRemove }) {
  const total    = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const itemCount = cart.reduce((s, i) => s + i.qty, 0);
  const freeShip = 150;
  const shipping = total >= freeShip ? 0 : 18;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[80] bg-black/65 backdrop-blur-sm"
            initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            className="fixed top-0 right-0 bottom-0 z-[90] w-full max-w-md flex flex-col overflow-hidden border-l border-[#D4A337]/18 shadow-[−8px_0_60px_rgba(0,0,0,0.7)]"
            style={{ background: '#0A0A0F' }}
            initial={{ x:'100%' }}
            animate={{ x:0 }}
            exit={{ x:'100%' }}
            transition={{ type:'spring', stiffness:280, damping:32 }}
          >
            <div className="absolute top-0 left-0 right-0 h-px" style={{ background:'linear-gradient(90deg,transparent,#D4A337,transparent)' }} />

            {/* Header */}
            <div className="flex items-center justify-between px-5 sm:px-6 py-4 sm:py-5 border-b border-[#D4A337]/14 shrink-0">
              <div className="flex items-center gap-3">
                <ShoppingCart className="w-5 h-5 text-[#D4A337]" />
                <span className="font-serif text-lg sm:text-xl font-semibold text-[#EDE8DE]">Your Selection</span>
                {itemCount > 0 && (
                  <span className="w-5 h-5 bg-[#D4A337] text-[#0A0A0F] text-[0.6rem] font-bold rounded-full flex items-center justify-center">{itemCount}</span>
                )}
              </div>
              <button
                onClick={onClose}
                className="w-9 h-9 border border-[#EDE8DE]/14 flex items-center justify-center text-[#EDE8DE]/45 hover:border-[#D4A337]/40 hover:text-[#D4A337] transition-all duration-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-4">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-16">
                  <div className="w-16 h-16 border border-[#D4A337]/18 flex items-center justify-center mb-5">
                    <Package className="w-7 h-7 text-[#D4A337]/28" />
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl text-[#EDE8DE]/52 mb-2">Your cart is empty</h3>
                  <p className="text-[0.78rem] text-[#EDE8DE]/28 mb-7 leading-relaxed">Discover our curated collection of world-class spirits</p>
                  <button onClick={onClose} className="btn-outline text-[0.7rem]">Browse Collection</button>
                </div>
              ) : (
                <div className="space-y-4">
                  <AnimatePresence>
                    {cart.map(item => (
                      <motion.div
                        key={item.id}
                        className="glass-card p-4 flex gap-4"
                        layout
                        initial={{ opacity:0, x:20 }}
                        animate={{ opacity:1, x:0 }}
                        exit={{ opacity:0, x:-20 }}
                      >
                        <img src={item.image} alt={item.name} className="w-16 h-20 sm:w-18 sm:h-22 object-cover shrink-0 opacity-78" />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-serif text-[0.9rem] sm:text-base font-semibold text-[#EDE8DE] leading-snug mb-0.5 line-clamp-2">{item.name}</h4>
                          <p className="text-[0.65rem] text-[#EDE8DE]/38 mb-1">{item.origin} · {item.volume}</p>
                          <p className="text-[0.62rem] text-[#EDE8DE]/28 mb-3">{item.abv}% ABV</p>
                          <div className="flex items-center justify-between gap-2">
                            {/* Qty */}
                            <div className="flex items-center border border-[#D4A337]/22">
                              <button className="w-8 h-8 flex items-center justify-center text-[#EDE8DE]/45 hover:text-[#D4A337] hover:bg-[#D4A337]/8 transition-all duration-200"
                                onClick={() => onUpdateQty(item.id, item.qty - 1)}>
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-8 text-center text-[0.78rem] text-[#EDE8DE]/75 font-semibold">{item.qty}</span>
                              <button className="w-8 h-8 flex items-center justify-center text-[#EDE8DE]/45 hover:text-[#D4A337] hover:bg-[#D4A337]/8 transition-all duration-200"
                                onClick={() => onUpdateQty(item.id, item.qty + 1)}>
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="font-serif text-base sm:text-lg font-bold gold-text">${(item.price * item.qty).toFixed(2)}</span>
                              <button className="text-[#EDE8DE]/20 hover:text-red-400 transition-colors duration-300" onClick={() => onRemove(item.id)}>
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="px-5 sm:px-6 py-5 border-t border-[#D4A337]/14 shrink-0">
                {/* Trust strip */}
                <div className="flex items-center justify-center gap-3 sm:gap-5 mb-4 py-3 border border-[#D4A337]/14" style={{ background:'rgba(212,163,55,0.04)' }}>
                  {['Authenticated','Insured','Age Verified'].map(t => (
                    <span key={t} className="text-[0.58rem] tracking-[0.1em] uppercase text-[#D4A337]/60 font-semibold">✓ {t}</span>
                  ))}
                </div>

                {/* Totals */}
                <div className="space-y-2 mb-4">
                  {[
                    { l:`Subtotal (${itemCount} item${itemCount !== 1 ? 's' : ''})`, v:`$${total.toFixed(2)}`, dim:true },
                    { l:'Premium Packaging', v:'Complimentary', gold:true },
                    { l:'Shipping', v: total >= freeShip ? 'Free' : '$18.00', dim:true },
                  ].map(row => (
                    <div key={row.l} className="flex justify-between text-[0.75rem]">
                      <span className="text-[#EDE8DE]/38">{row.l}</span>
                      <span className={row.gold ? 'text-[#D4A337]/65' : 'text-[#EDE8DE]/58'}>{row.v}</span>
                    </div>
                  ))}
                  <div className="h-px bg-[#D4A337]/12 my-2" />
                  <div className="flex justify-between">
                    <span className="font-serif text-base sm:text-lg text-[#EDE8DE]">Total</span>
                    <span className="font-serif text-xl sm:text-2xl font-bold gold-text">${(total + shipping).toFixed(2)}</span>
                  </div>
                </div>

                {/* Free shipping bar */}
                {total < freeShip && (
                  <div className="mb-4">
                    <div className="flex justify-between text-[0.62rem] text-[#EDE8DE]/28 mb-1.5">
                      <span>Add ${(freeShip - total).toFixed(2)} for free shipping</span>
                      <span>{Math.round((total / freeShip) * 100)}%</span>
                    </div>
                    <div className="h-1.5 bg-[#18120A] rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background:'linear-gradient(90deg, #8B6914, #D4A337)' }}
                        animate={{ width:`${Math.min((total/freeShip)*100,100)}%` }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  </div>
                )}

                <motion.button
                  className="btn-primary w-full py-4 text-[0.72rem]"
                  whileHover={{ scale:1.01 }}
                  whileTap={{ scale:0.99 }}
                >
                  Proceed to Checkout <ArrowRight className="w-4 h-4" />
                </motion.button>
                <p className="text-[0.62rem] text-[#EDE8DE]/18 text-center mt-3">Secure checkout · Age verification required at delivery</p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
