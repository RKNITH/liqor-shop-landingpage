import { motion } from 'framer-motion';
import { Check, Crown, Star, Gem } from 'lucide-react';
import { membershipPlans } from '../data/products';

const Icons = [Star, Crown, Gem];

export default function Membership() {
  return (
    <section id="membership" className="py-20 sm:py-28 relative">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(122,16,32,0.11) 0%, transparent 65%)' }} />

      <div className="section-wrap relative">
        <motion.div className="text-center mb-10 sm:mb-14" initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}>
          <div className="section-label mb-4">Exclusive Access</div>
          <h2 className="section-heading mb-4">Tasting Club <span className="gold-text">Membership</span></h2>
          <p className="section-subheading max-w-xl mx-auto">
            Join an exclusive community of spirit enthusiasts. Monthly curations, rare access, and privileges befitting a true connoisseur.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {membershipPlans.map((plan, idx) => {
            const Icon = Icons[idx];
            return (
              <motion.div
                key={plan.id}
                className={`relative flex flex-col overflow-hidden transition-all duration-350 ${
                  plan.highlight
                    ? 'border border-[#D4A337]/55 bg-gradient-to-b from-[rgba(212,163,55,0.07)] to-[rgba(122,16,32,0.05)]'
                    : 'glass-card glass-card-hover'
                }`}
                initial={{ opacity:0, y:36 }}
                whileInView={{ opacity:1, y:0 }}
                viewport={{ once:true }}
                transition={{ delay: idx * 0.14, duration: 0.7 }}
              >
                {plan.highlight && (
                  <div className="absolute top-0 left-0 right-0 h-px" style={{ background:'linear-gradient(90deg,transparent,#D4A337,transparent)' }} />
                )}
                {plan.badge && (
                  <div className="absolute top-5 right-5">
                    <span className={plan.badge === 'Most Popular' ? 'badge-new' : 'badge-limited'}>{plan.badge.toUpperCase()}</span>
                  </div>
                )}

                <div className="p-7 sm:p-9 flex flex-col flex-1">
                  <div className={`w-13 h-13 sm:w-14 sm:h-14 mb-6 flex items-center justify-center border ${plan.highlight ? 'border-[#D4A337] bg-[#D4A337]/12' : 'border-[#D4A337]/28'}`}>
                    <Icon className={`w-6 h-6 ${plan.highlight ? 'text-[#D4A337]' : 'text-[#D4A337]/55'}`} />
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#EDE8DE] mb-1">{plan.name}</h3>
                  <p className="text-[0.78rem] text-[#EDE8DE]/38 italic mb-6">{plan.description}</p>

                  <div className="flex items-end gap-1 mb-6">
                    <span className="font-serif font-bold gold-text leading-none" style={{ fontSize:'clamp(2.2rem,5vw,3rem)' }}>${plan.price}</span>
                    <span className="text-[0.75rem] text-[#EDE8DE]/35 mb-1.5">/{plan.period}</span>
                  </div>

                  <div className="h-px bg-[#D4A337]/14 mb-6" />

                  <ul className="space-y-3.5 mb-8 flex-1">
                    {plan.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className={`w-5 h-5 mt-0.5 flex items-center justify-center shrink-0 border ${plan.highlight ? 'border-[#D4A337] bg-[#D4A337]' : 'border-[#D4A337]/38'}`}>
                          <Check className={`w-3 h-3 ${plan.highlight ? 'text-[#0A0A0F]' : 'text-[#D4A337]'}`} />
                        </div>
                        <span className="text-[0.78rem] text-[#EDE8DE]/58 leading-snug">{f}</span>
                      </li>
                    ))}
                  </ul>

                  <motion.button
                    className={`w-full text-[0.72rem] py-4 ${plan.highlight ? 'btn-primary' : 'btn-outline'}`}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    {plan.highlight ? 'Join Now — Most Popular' : 'Select This Plan'}
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.p
          className="text-center text-[0.7rem] text-[#EDE8DE]/25 mt-8 tracking-[0.08em]"
          initial={{ opacity:0 }} whileInView={{ opacity:1 }} viewport={{ once:true }} transition={{ delay:0.5 }}
        >
          Cancel anytime. No long-term commitments. All deliveries include tasting notes and expert curation cards.
        </motion.p>
      </div>
    </section>
  );
}
