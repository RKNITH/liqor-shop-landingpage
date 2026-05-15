import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, Check, Gift, Shield, Truck, Star } from 'lucide-react';

const features = [
  { icon:Shield, title:'Authenticity Guaranteed', desc:'Every bottle verified directly from licensed distilleries and certified importers. Zero counterfeits, ever.' },
  { icon:Star,   title:'Expert Curation',         desc:'Our panel of master distillers and sommeliers personally selects every expression in our catalogue.' },
  { icon:Truck,  title:'Climate-Controlled',       desc:'Temperature-monitored from warehouse to your door. Fragile packaging, discreet and secure labeling.' },
  { icon:Gift,   title:'Premium Gift Services',    desc:'Engraving, bespoke packaging, handwritten cards, and full corporate gifting programs for any occasion.' },
];

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  return (
    <>
      {/* Why Choose Us */}
      <section id="about" className="py-20 sm:py-28 relative">
        <div className="absolute inset-0" style={{ background:'radial-gradient(ellipse at 50% 50%, rgba(212,163,55,0.04) 0%, transparent 65%)' }} />
        <div className="section-wrap relative">
          <motion.div className="text-center mb-10 sm:mb-14" initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}>
            <div className="section-label mb-4">Our Promise</div>
            <h2 className="section-heading mb-4">Why Choose <span className="gold-text">ELIXIR</span></h2>
            <p className="section-subheading max-w-xl mx-auto">The world's most discerning spirits enthusiasts trust us with their collection</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {features.map((f, idx) => (
              <motion.div
                key={f.title}
                className="glass-card glass-card-hover p-7 sm:p-8 text-center"
                initial={{ opacity:0, y:28 }}
                whileInView={{ opacity:1, y:0 }}
                viewport={{ once:true }}
                transition={{ delay: idx * 0.11 }}
              >
                <div className="w-14 h-14 mx-auto mb-5 border border-[#D4A337]/28 flex items-center justify-center rotate-45 hover:border-[#D4A337] transition-colors duration-300">
                  <f.icon className="w-6 h-6 text-[#D4A337] -rotate-45" />
                </div>
                <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#EDE8DE] mb-3 leading-snug">{f.title}</h3>
                <p className="text-[0.78rem] text-[#EDE8DE]/48 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage:'url(https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=1800&q=80)', opacity: 0.12 }} />
        <div className="absolute inset-0" style={{ background:'linear-gradient(135deg, rgba(10,10,15,0.97) 0%, rgba(122,16,32,0.45) 50%, rgba(10,10,15,0.97) 100%)' }} />
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background:'linear-gradient(90deg,transparent,rgba(212,163,55,0.45),transparent)' }} />
        <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background:'linear-gradient(90deg,transparent,rgba(212,163,55,0.45),transparent)' }} />

        <div className="section-wrap relative text-center">
          <motion.div initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}>
            <div className="section-label mb-6">Limited Time</div>
            <h2 className="font-serif font-bold text-[#EDE8DE] mb-5 leading-tight" style={{ fontSize:'clamp(2rem,5vw,3.8rem)' }}>
              Begin Your Journey Into<br /><span className="gold-text italic">Rare Excellence</span>
            </h2>
            <p className="text-[0.85rem] sm:text-base text-[#EDE8DE]/50 mb-10 max-w-xl mx-auto leading-relaxed">
              Join over 48,000 collectors who trust ELIXIR. New members receive complimentary expert consultation and 10% off their first order.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#products" className="btn-primary py-4 text-[0.72rem]">Shop The Collection <ArrowRight className="w-4 h-4" /></a>
              <a href="#membership" className="btn-outline py-4 text-[0.72rem]">Explore Membership</a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 sm:py-24 relative">
        <div className="section-wrap max-w-xl mx-auto text-center">
          <motion.div initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}>
            <Mail className="w-9 h-9 text-[#D4A337]/55 mx-auto mb-5" />
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#EDE8DE] mb-3">
              The Cellar <span className="gold-text">Dispatch</span>
            </h2>
            <p className="text-[0.8rem] sm:text-[0.85rem] text-[#EDE8DE]/42 mb-8 leading-relaxed">
              Monthly releases, limited edition alerts, cocktail recipes, and stories from the world's finest distilleries — curated for the genuinely curious.
            </p>

            {subscribed ? (
              <motion.div className="flex items-center justify-center gap-3 text-[#D4A337]" initial={{ scale:0.85, opacity:0 }} animate={{ scale:1, opacity:1 }}>
                <div className="w-9 h-9 border border-[#D4A337] flex items-center justify-center">
                  <Check className="w-4 h-4" />
                </div>
                <span className="text-base font-medium tracking-[0.08em]">Welcome to The Cellar Dispatch</span>
              </motion.div>
            ) : (
              <form
                onSubmit={e => { e.preventDefault(); if (email) setSubscribed(true); }}
                className="flex flex-col sm:flex-row gap-3"
              >
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 bg-[#18120A] border border-[#D4A337]/22 text-[#EDE8DE]/75 placeholder-[#EDE8DE]/22 text-[0.82rem] px-4 py-3.5 focus:outline-none focus:border-[#D4A337]/55 rounded-none"
                  required
                />
                <motion.button type="submit" className="btn-primary text-[0.72rem] py-3.5 px-6 shrink-0" whileHover={{ scale:1.02 }} whileTap={{ scale:0.98 }}>
                  Subscribe <ArrowRight className="w-3.5 h-3.5" />
                </motion.button>
              </form>
            )}
            <p className="text-[0.62rem] text-[#EDE8DE]/20 mt-4 tracking-[0.05em]">No spam. Unsubscribe at any time. We respect your privacy.</p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
