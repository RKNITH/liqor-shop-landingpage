import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Sparkles, ChevronRight } from 'lucide-react';
import { products } from '../data/products';

const questions = [
  {
    id: 'occasion',
    question: 'What is the occasion?',
    options: [
      { label: 'Evening Sipping', icon: '🌙', value: 'sipping' },
      { label: 'Celebration', icon: '✨', value: 'celebration' },
      { label: 'Cocktail Making', icon: '🍹', value: 'cocktail' },
      { label: 'Gift Giving', icon: '🎁', value: 'gift' },
    ],
  },
  {
    id: 'flavor',
    question: 'Which flavor profile calls to you?',
    options: [
      { label: 'Rich & Sweet', icon: '🍯', value: 'sweet' },
      { label: 'Smoky & Bold', icon: '🔥', value: 'smoky' },
      { label: 'Fruity & Floral', icon: '🌸', value: 'fruity' },
      { label: 'Crisp & Clean', icon: '💎', value: 'clean' },
    ],
  },
  {
    id: 'budget',
    question: 'What is your budget per bottle?',
    options: [
      { label: 'Under $75',      icon: '💚', value: 'budget' },
      { label: '$75 – $200',     icon: '💛', value: 'mid' },
      { label: '$200 – $500',    icon: '🔶', value: 'premium' },
      { label: 'No Limit',       icon: '💎', value: 'ultra' },
    ],
  },
];

function getRecs(answers) {
  let r = [...products];
  if (answers.flavor === 'smoky')  r = r.filter(p => p.flavors.smoky > 40);
  if (answers.flavor === 'fruity') r = r.filter(p => p.flavors.fruity > 70);
  if (answers.flavor === 'sweet')  r = r.filter(p => p.flavors.fruity > 60 && p.flavors.oaky > 50);
  if (answers.budget === 'budget') r = r.filter(p => p.price < 75);
  if (answers.budget === 'mid')    r = r.filter(p => p.price >= 75  && p.price <= 200);
  if (answers.budget === 'premium')r = r.filter(p => p.price > 200 && p.price <= 500);
  if (answers.budget === 'ultra')  r = r.filter(p => p.price > 500);
  if (r.length === 0) r = products.filter(p => p.isBestseller);
  return r.slice(0, 3);
}

export default function SpiritFinder({ onAddToCart }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [recs, setRecs] = useState(null);

  const pick = (qId, val) => {
    const next = { ...answers, [qId]: val };
    setAnswers(next);
    if (step < questions.length - 1) setStep(step + 1);
    else setRecs(getRecs(next));
  };

  const reset = () => { setStep(0); setAnswers({}); setRecs(null); };

  const q = questions[step];

  return (
    <section id="spirit-finder" className="py-20 sm:py-28 relative">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(212,163,55,0.05) 0%, transparent 65%)' }} />

      <div className="section-wrap relative">
        <motion.div
          className="text-center mb-10 sm:mb-14"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="section-label mb-4">Personalised</div>
          <h2 className="section-heading mb-4">Spirit <span className="gold-text">Finder</span></h2>
          <p className="section-subheading max-w-xl mx-auto">
            Answer three questions and let our sommelier algorithm find your perfect match
          </p>
        </motion.div>

        <div className="glass-card p-6 sm:p-10 md:p-14 max-w-4xl mx-auto relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #D4A337, transparent)' }} />

          <AnimatePresence mode="wait">
            {!recs ? (
              <motion.div key={step} initial={{ opacity:0, x:40 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:-40 }} transition={{ duration: 0.38 }}>
                {/* Progress steps */}
                <div className="flex items-center gap-3 mb-8 sm:mb-12">
                  {questions.map((_, i) => (
                    <div key={i} className="flex items-center gap-3 flex-1">
                      <div className={`w-7 h-7 sm:w-8 sm:h-8 border flex items-center justify-center text-[0.65rem] font-bold transition-all duration-350 ${
                        i < step  ? 'border-[#D4A337] bg-[#D4A337] text-[#0A0A0F]' :
                        i === step ? 'border-[#D4A337] text-[#D4A337]' :
                                     'border-[#EDE8DE]/18 text-[#EDE8DE]/30'
                      }`}>{i + 1}</div>
                      {i < questions.length - 1 && (
                        <div className="flex-1 h-px bg-[#EDE8DE]/10">
                          <div className="h-full bg-[#D4A337] transition-all duration-500" style={{ width: i < step ? '100%' : '0%' }} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl text-[#EDE8DE] mb-8 sm:mb-10">{q.question}</h3>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                  {q.options.map(opt => (
                    <motion.button
                      key={opt.value}
                      onClick={() => pick(q.id, opt.value)}
                      className="glass-card border border-[#D4A337]/14 p-5 sm:p-7 flex flex-col items-center gap-3 hover:border-[#D4A337]/50 hover:bg-[#D4A337]/6 transition-all duration-300 group"
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <span className="text-3xl sm:text-4xl group-hover:scale-110 transition-transform duration-300">{opt.icon}</span>
                      <span className="text-[0.7rem] sm:text-[0.75rem] tracking-[0.08em] uppercase font-semibold text-[#EDE8DE]/65 group-hover:text-[#D4A337] transition-colors duration-300 text-center leading-snug">
                        {opt.label}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div key="results" initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration: 0.5 }}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 sm:mb-10">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="w-4 h-4 text-[#D4A337]" />
                      <span className="text-[0.68rem] tracking-[0.28em] uppercase text-[#D4A337] font-semibold">Your Perfect Match</span>
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#EDE8DE]">We Found {recs.length} Spirits For You</h3>
                  </div>
                  <button onClick={reset} className="flex items-center gap-2 text-[0.68rem] tracking-[0.1em] uppercase text-[#EDE8DE]/38 hover:text-[#D4A337] transition-colors font-semibold shrink-0">
                    <RotateCcw className="w-3.5 h-3.5" /> Retake Quiz
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {recs.map((p, i) => (
                    <motion.div
                      key={p.id}
                      className="glass-card p-4 border border-[#D4A337]/14 hover:border-[#D4A337]/40 transition-all duration-300"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.14 }}
                    >
                      <img src={p.image} alt={p.name} className="w-full h-40 sm:h-44 object-cover mb-4 opacity-78" loading="lazy" />
                      {i === 0 && <div className="badge-new mb-2">Top Pick</div>}
                      <h4 className="font-serif text-base sm:text-lg font-semibold text-[#EDE8DE] mb-1 leading-snug">{p.name}</h4>
                      <p className="text-[0.68rem] text-[#EDE8DE]/38 mb-4">{p.origin} · {p.abv}% ABV</p>
                      <div className="flex items-center justify-between">
                        <span className="font-serif text-xl font-bold gold-text">${p.price}</span>
                        <button
                          className="flex items-center gap-1 text-[0.65rem] tracking-[0.1em] uppercase font-bold px-3 py-2 border border-[#D4A337]/45 text-[#D4A337] hover:bg-[#D4A337] hover:text-[#0A0A0F] transition-all duration-300"
                          onClick={() => onAddToCart(p)}
                        >
                          Add <ChevronRight className="w-3 h-3" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
