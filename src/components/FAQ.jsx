import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { faqs } from '../data/products';

export default function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <section id="faq" className="py-20 sm:py-28 relative">
      <div className="section-wrap max-w-3xl mx-auto">
        <motion.div className="text-center mb-10 sm:mb-14" initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}>
          <div className="section-label mb-4">Common Questions</div>
          <h2 className="section-heading mb-4">Frequently Asked <span className="gold-text">Questions</span></h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              className="glass-card overflow-hidden"
              initial={{ opacity:0, y:18 }}
              whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }}
              transition={{ delay: idx * 0.08 }}
            >
              <button
                className="w-full flex items-center justify-between p-5 sm:p-6 text-left group gap-4"
                onClick={() => setOpen(open === idx ? null : idx)}
              >
                <span className="font-serif text-base sm:text-lg font-medium text-[#EDE8DE] group-hover:text-[#E8BB5A] transition-colors duration-300 leading-snug">
                  {faq.q}
                </span>
                <div className={`w-8 h-8 sm:w-9 sm:h-9 border flex items-center justify-center shrink-0 transition-all duration-300 ${
                  open === idx ? 'border-[#D4A337] bg-[#D4A337]/14' : 'border-[#EDE8DE]/18'
                }`}>
                  {open === idx
                    ? <Minus className="w-3.5 h-3.5 text-[#D4A337]" />
                    : <Plus className="w-3.5 h-3.5 text-[#EDE8DE]/45" />}
                </div>
              </button>

              <AnimatePresence>
                {open === idx && (
                  <motion.div
                    initial={{ height:0, opacity:0 }}
                    animate={{ height:'auto', opacity:1 }}
                    exit={{ height:0, opacity:0 }}
                    transition={{ duration: 0.32, ease:[0.4,0,0.2,1] }}
                  >
                    <div className="px-5 sm:px-6 pb-6 border-t border-[#D4A337]/10 pt-4">
                      <p className="text-[0.8rem] sm:text-[0.82rem] text-[#EDE8DE]/52 leading-relaxed">{faq.a}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
