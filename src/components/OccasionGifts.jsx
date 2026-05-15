import { motion } from 'framer-motion';
import { Gift, ArrowRight } from 'lucide-react';

const occasions = [
  { id:'celebrations', title:'Celebrations', subtitle:'Birthdays, Anniversaries & Milestones', description:"Mark life's greatest moments with expressions as exceptional as the occasion. Champagne, aged whiskies, and prestige spirits curated for unforgettable memories.", price:'From $89', tag:'Popular', image:'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=700&q=85', items:['Dom Pérignon Gift Box','Single Malt Trio','Celebration Hamper'] },
  { id:'corporate', title:'Corporate Gifts', subtitle:'Impress Clients & Reward Teams', description:'Premium corporate gifting with bespoke engraving, branded packaging, and white-glove concierge service. Minimum 5 units, fully customisable.', price:'From $120', tag:'Best Value', image:'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=700&q=85', items:['Branded Whisky Sets','Executive Collections','Engraved Bottles'] },
  { id:'weddings', title:'Weddings', subtitle:'Favours, Speeches & Bridal Suites', description:'From elegant champagne towers to personalised whisky favours, we craft the perfect spirit experience for your most important day.', price:'From $55', tag:'Bespoke', image:'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=700&q=85', items:['Wedding Favour Sets','Speech Whisky','Personalised Labels'] },
  { id:'parties', title:'Parties & Events', subtitle:'Cocktail Bars & Entertaining', description:'Stock your home bar like a professional. Curated spirit packages for cocktail parties, tastings, and entertaining — with recipe cards included.', price:'From $149', tag:'Complete Kit', image:'https://images.unsplash.com/photo-1558642891-54be180ea339?w=700&q=85', items:['Home Bar Starter Kit','Cocktail Party Pack','Tasting Flight Sets'] },
];

export default function OccasionGifts() {
  return (
    <section id="gifts" className="py-20 sm:py-28 relative">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 30% 70%, rgba(122,16,32,0.08) 0%, transparent 55%)' }} />

      <div className="section-wrap relative">
        <motion.div className="text-center mb-10 sm:mb-14" initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}>
          <div className="section-label mb-4">Gift Curation</div>
          <h2 className="section-heading mb-4">Gifts for Every <span className="gold-text">Occasion</span></h2>
          <p className="section-subheading max-w-xl mx-auto">Thoughtfully curated, beautifully presented. Personalisation and engraving on all orders.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {occasions.map((occ, idx) => (
            <motion.div
              key={occ.id}
              className="group relative overflow-hidden cursor-pointer"
              initial={{ opacity:0, y:36 }}
              whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }}
              transition={{ delay: idx * 0.11 }}
            >
              <div className="relative h-64 sm:h-80 overflow-hidden">
                <img src={occ.image} alt={occ.title}
                  className="w-full h-full object-cover opacity-48 group-hover:opacity-65 group-hover:scale-106 transition-all duration-700"
                  loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F]/96 via-[#0A0A0F]/35 to-[#0A0A0F]/12" />
                <div className="absolute inset-0 border border-transparent group-hover:border-[#D4A337]/32 transition-colors duration-500" />
                <div className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: 'linear-gradient(90deg,transparent,#D4A337,transparent)' }} />

                {/* Tag */}
                <div className="absolute top-4 left-4"><span className="badge-new">{occ.tag}</span></div>
                <div className="absolute top-4 right-4 w-10 h-10 border border-[#D4A337]/28 flex items-center justify-center group-hover:border-[#D4A337] group-hover:bg-[#D4A337]/12 transition-all duration-300">
                  <Gift className="w-4 h-4 text-[#D4A337]" />
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7">
                  <p className="text-[0.65rem] tracking-[0.16em] uppercase text-[#D4A337]/65 mb-1.5">{occ.subtitle}</p>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#EDE8DE] mb-2 group-hover:text-[#E8BB5A] transition-colors duration-300">{occ.title}</h3>
                  <p className="text-[0.75rem] text-[#EDE8DE]/48 leading-relaxed mb-4 max-w-sm">{occ.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {occ.items.map(item => <span key={item} className="tag-pill">{item}</span>)}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-xl sm:text-2xl font-bold gold-text">{occ.price}</span>
                    <motion.a href="#products" className="flex items-center gap-1.5 text-[0.7rem] tracking-[0.14em] uppercase font-semibold text-[#D4A337] border-b border-[#D4A337]/35 hover:border-[#D4A337] transition-colors pb-0.5" whileHover={{ x: 4 }}>
                      Explore <ArrowRight className="w-3.5 h-3.5" />
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Personalisation callout */}
        <motion.div
          className="glass-card mt-5 sm:mt-6 p-6 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative overflow-hidden"
          initial={{ opacity:0, y:20 }}
          whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }}
          transition={{ delay: 0.3 }}
        >
          <div className="absolute top-0 left-0 right-0 h-px" style={{ background:'linear-gradient(90deg,transparent,rgba(212,163,55,0.35),transparent)' }} />
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-2xl">✍️</span>
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#EDE8DE]">Personalisation &amp; Engraving</h3>
            </div>
            <p className="text-[0.78rem] text-[#EDE8DE]/48 leading-relaxed max-w-2xl">
              Make it truly unique. Add a custom engraved message, personalised label, or handwritten card to any bottle. Our artisan team handles every detail with meticulous care.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full lg:w-auto">
            <div className="text-center px-6 py-3.5 border border-[#D4A337]/22">
              <div className="font-serif text-xl font-bold gold-text">Free</div>
              <div className="text-[0.62rem] tracking-[0.12em] uppercase text-[#EDE8DE]/38 mt-0.5">Engraving</div>
            </div>
            <div className="text-center px-6 py-3.5 border border-[#D4A337]/22">
              <div className="font-serif text-xl font-bold gold-text">24hr</div>
              <div className="text-[0.62rem] tracking-[0.12em] uppercase text-[#EDE8DE]/38 mt-0.5">Turnaround</div>
            </div>
            <a href="#" className="btn-primary text-[0.7rem] py-3.5">Personalise Now</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
