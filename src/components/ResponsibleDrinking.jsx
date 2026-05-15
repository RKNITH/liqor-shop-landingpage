import { motion } from 'framer-motion';
import { Heart, Phone, AlertTriangle, Clock, Users, BookOpen } from 'lucide-react';

const tips = [
  { icon:Clock,    title:'Pace Yourself',       desc:'Your body processes roughly one standard drink per hour. Savour quality spirits slowly — they reward your full attention.' },
  { icon:Users,    title:'Look Out for Others', desc:'Keep an eye on friends. Never let someone drive after drinking, and always designate a sober driver before the evening begins.' },
  { icon:Heart,    title:'Know Your Limits',    desc:'Body weight, food intake, and medications affect how alcohol impacts you. Know your own limits and respect them without compromise.' },
  { icon:BookOpen, title:'Drink to Appreciate', desc:'Premium spirits reward those who drink slowly and mindfully. Sip, savour, and discover. Quality always over quantity.' },
];

const resources = [
  { name:'Drinkaware',      phone:'0300 123 1110',  region:'UK' },
  { name:'SAMHSA Helpline', phone:'1-800-662-4357', region:'USA' },
  { name:'Drink Wise',      phone:'1800 250 015',   region:'Australia' },
  { name:'Alcohol Concern', phone:'020 7566 9800',  region:'International' },
];

export default function ResponsibleDrinking() {
  return (
    <section className="py-20 sm:py-28 relative">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 100%, rgba(122,16,32,0.09) 0%, transparent 55%)' }} />

      <div className="section-wrap relative">
        <motion.div className="text-center mb-10 sm:mb-14" initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}>
          <div className="section-label mb-4">Our Commitment</div>
          <h2 className="section-heading mb-4">Drink <span className="gold-text">Responsibly</span></h2>
          <p className="section-subheading max-w-2xl mx-auto">
            At ELIXIR, we believe the finest spirits are best enjoyed with care, intention, and deep respect. We are committed to promoting responsible alcohol consumption.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-10 sm:mb-12">
          {tips.map((tip, idx) => (
            <motion.div
              key={tip.title}
              className="glass-card p-6 sm:p-7 border-l-2 border-l-[#D4A337]/32"
              initial={{ opacity:0, y:18 }}
              whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }}
              transition={{ delay: idx * 0.1 }}
            >
              <tip.icon className="w-5 h-5 text-[#D4A337]/65 mb-4" />
              <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#EDE8DE] mb-2.5">{tip.title}</h3>
              <p className="text-[0.78rem] text-[#EDE8DE]/45 leading-relaxed">{tip.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="glass-card p-6 sm:p-10 relative overflow-hidden"
          initial={{ opacity:0, y:20 }}
          whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }}
          transition={{ delay: 0.3 }}
        >
          <div className="absolute top-0 left-0 right-0 h-px" style={{ background:'linear-gradient(90deg,transparent,rgba(212,163,55,0.3),transparent)' }} />

          <div className="flex items-start gap-4 mb-7">
            <div className="w-11 h-11 border border-[#D4A337]/38 flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5 text-[#D4A337]" />
            </div>
            <div>
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#EDE8DE] mb-2">Support Resources</h3>
              <p className="text-[0.78rem] text-[#EDE8DE]/45 leading-relaxed max-w-2xl">
                If you or someone you know is struggling with alcohol dependency, these confidential helplines are available 24/7.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
            {resources.map(r => (
              <div key={r.name} className="border border-[#D4A337]/14 p-4 sm:p-5 hover:border-[#D4A337]/32 transition-colors duration-300">
                <div className="text-[0.62rem] tracking-[0.15em] uppercase text-[#D4A337]/55 mb-1">{r.region}</div>
                <div className="font-serif text-base sm:text-lg font-semibold text-[#EDE8DE] mb-1">{r.name}</div>
                <div className="text-[0.8rem] text-[#D4A337]/75 font-semibold">{r.phone}</div>
              </div>
            ))}
          </div>

          <div className="flex items-start gap-3 p-4 sm:p-5 border border-[#7A1020]/35" style={{ background:'rgba(122,16,32,0.08)' }}>
            <AlertTriangle className="w-4 h-4 text-[#D4A337]/65 shrink-0 mt-0.5" />
            <p className="text-[0.72rem] text-[#EDE8DE]/40 leading-relaxed">
              <strong className="text-[#EDE8DE]/55">ELIXIR promotes responsible consumption.</strong> Alcohol should not be consumed during pregnancy, while operating machinery or driving, when taking certain medications, or by anyone under the legal drinking age.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
