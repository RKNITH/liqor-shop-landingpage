import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Calendar } from 'lucide-react';

const stories = [
  { id:1, distillery:'Glenfiddich', country:'Scotland', founded:1887, headline:'The Family That Never Stopped Innovating', story:"On Christmas Day 1887, William Grant lit the fires of a copper pot still in the frozen hills of Speyside. Five generations later, Glenfiddich remains the world's most awarded single malt — the spirit of daring that defined its founder has never dimmed.", image:'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=700&q=85', tag:'Single Malt', highlight:"World's most awarded single malt" },
  { id:2, distillery:'Moët & Chandon', country:'France', founded:1743, headline:'280 Years of Champagne Excellence', story:"Since 1743, the cellars beneath Épernay have held the secrets of the world's most celebrated champagne house. Claude Moët's vision — that champagne should be the drink of emperors and artists alike — has guided every vintage for nearly three centuries.", image:'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=700&q=85', tag:'Champagne', highlight:'28km of historic chalk cellars' },
  { id:3, distillery:'Patrón', country:'Mexico', founded:1989, headline:'Redefined What Tequila Could Be', story:"Long before artisan tequila was a concept, Patrón's founders were hand-filling bottles in a tiny Jalisco hacienda. Their conviction — that tequila deserved the same reverence as the finest Scotch — changed an entire category forever.", image:'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=700&q=85', tag:'Tequila', highlight:'Traditional tahona stone-ground agave' },
];

export default function DistilleryStories() {
  return (
    <section className="py-20 sm:py-28 relative">
      <div className="section-wrap">
        <motion.div className="text-center mb-10 sm:mb-14" initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}>
          <div className="section-label mb-4">The Craft</div>
          <h2 className="section-heading mb-4">Distillery <span className="gold-text">Stories</span></h2>
          <p className="section-subheading max-w-xl mx-auto">Behind every extraordinary bottle is a story of passion, patience, and craft passed through generations</p>
        </motion.div>

        <div className="space-y-5 sm:space-y-6">
          {stories.map((story, idx) => (
            <motion.div
              key={story.id}
              className="glass-card glass-card-hover overflow-hidden group"
              initial={{ opacity:0, y:28 }}
              whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                {/* Image */}
                <div className="relative md:w-2/5 h-56 sm:h-64 md:h-auto overflow-hidden">
                  <img src={story.image} alt={story.distillery}
                    className="w-full h-full object-cover opacity-55 group-hover:opacity-75 group-hover:scale-106 transition-all duration-700"
                    loading="lazy" />
                  <div className={`absolute inset-0 bg-gradient-to-${idx%2===0?'r':'l'} from-transparent to-[#0A0A0F]/80`} />
                  <div className="absolute top-4 left-4"><span className="tag-pill">{story.tag}</span></div>
                </div>

                {/* Content */}
                <div className="md:w-3/5 p-6 sm:p-8 lg:p-12 flex flex-col justify-center">
                  <div className="flex flex-wrap items-center gap-3 sm:gap-5 mb-5">
                    <div className="flex items-center gap-2 text-[0.72rem] text-[#EDE8DE]/38">
                      <MapPin className="w-3.5 h-3.5 text-[#D4A337]/55" />{story.country}
                    </div>
                    <div className="flex items-center gap-2 text-[0.72rem] text-[#EDE8DE]/38">
                      <Calendar className="w-3.5 h-3.5 text-[#D4A337]/55" />Est. {story.founded}
                    </div>
                    <div className="glass-card px-3 py-1 text-[0.62rem] tracking-[0.08em] text-[#D4A337]/65 italic">{story.highlight}</div>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#EDE8DE] mb-1.5 group-hover:text-[#E8BB5A] transition-colors duration-300 leading-snug">
                    {story.distillery}
                  </h3>
                  <h4 className="font-serif text-base sm:text-lg font-normal italic text-[#D4A337]/65 mb-5">{story.headline}</h4>

                  <div className="h-px w-14 mb-5" style={{ background: 'linear-gradient(90deg, #D4A337, transparent)' }} />

                  <p className="text-[0.8rem] sm:text-[0.85rem] text-[#EDE8DE]/52 leading-relaxed mb-7">{story.story}</p>

                  <motion.a
                    href="#products"
                    className="inline-flex items-center gap-2 text-[0.72rem] tracking-[0.18em] uppercase font-semibold text-[#D4A337] w-fit"
                    whileHover={{ x: 5 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                  >
                    Explore {story.distillery} Collection <ArrowRight className="w-3.5 h-3.5" />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
