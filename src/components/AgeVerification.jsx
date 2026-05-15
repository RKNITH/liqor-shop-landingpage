import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, AlertTriangle } from 'lucide-react';
import { useState } from 'react';

export default function AgeVerification({ onVerified }) {
  const [declined, setDeclined] = useState(false);

  if (declined) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0A0A0F] px-5">
        <div className="text-center">
          <AlertTriangle className="w-14 h-14 text-[#D4A337] mx-auto mb-5" />
          <h2 className="font-serif text-2xl sm:text-3xl text-[#EDE8DE] mb-3">Access Restricted</h2>
          <p className="text-[#EDE8DE]/50 text-base leading-relaxed max-w-xs mx-auto">
            You must be of legal drinking age to access this site. Please return when you are of age.
          </p>
        </div>
      </div>
    );
  }

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center px-5"
        style={{ background: 'radial-gradient(ellipse at 50% 40%, rgba(122,16,32,0.25) 0%, rgba(10,10,15,0.99) 65%)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="particle" style={{
              left: `${10 + (i * 9) % 80}%`, bottom: 0,
              width: '2px', height: '2px',
              animationDelay: `${i * 0.9}s`,
              animationDuration: `${7 + i * 0.5}s`,
            }} />
          ))}
        </div>

        <motion.div
          className="glass-card w-full max-w-md p-8 sm:p-12 text-center relative overflow-hidden"
          initial={{ scale: 0.88, opacity: 0, y: 24 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7, ease: [0.4,0,0.2,1] }}
        >
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4A337] to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4A337]/30 to-transparent" />

          {/* Icon */}
          <div className="w-16 h-16 sm:w-18 sm:h-18 mx-auto mb-6 border border-[#D4A337]/45 flex items-center justify-center rotate-45 hover:border-[#D4A337] transition-colors duration-300">
            <ShieldCheck className="w-7 h-7 sm:w-8 sm:h-8 text-[#D4A337] -rotate-45" />
          </div>

          <div className="font-serif text-3xl sm:text-4xl font-bold gold-text tracking-[0.18em] mb-1">ELIXIR</div>
          <div className="text-[0.6rem] tracking-[0.38em] text-[#D4A337]/45 uppercase mb-8">Premium Spirits</div>

          <div className="divider-gold w-16 mb-8" />

          <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#EDE8DE] mb-4 leading-snug">
            Welcome to Our Exclusive Spirits Boutique
          </h2>
          <p className="text-[#EDE8DE]/50 text-sm sm:text-base leading-relaxed mb-8">
            This site contains content related to alcohol. You must be of legal drinking age to enter —
            <strong className="text-[#D4A337]/80"> 21+ in the USA</strong>, 18+ in most regions.
          </p>

          <div className="flex flex-col gap-3 mb-7">
            <motion.button
              className="btn-primary w-full py-4 text-[0.72rem]"
              onClick={onVerified}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
            >
              Yes — I Am of Legal Drinking Age
            </motion.button>
            <motion.button
              className="btn-outline w-full py-4 text-[0.72rem]"
              onClick={() => setDeclined(true)}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
            >
              No — I Am Under Legal Age
            </motion.button>
          </div>

          <p className="text-[#EDE8DE]/25 text-[0.62rem] leading-relaxed">
            By entering you confirm you are of legal drinking age and agree to our Terms.
            ELIXIR promotes responsible drinking. Drink responsibly. Never drink and drive.
          </p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
