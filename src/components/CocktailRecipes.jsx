import { motion } from 'framer-motion';
import { Clock, ChevronDown, Droplets } from 'lucide-react';
import { cocktailRecipes } from '../data/products';
import { useState } from 'react';

export default function CocktailRecipes() {
  const [active, setActive] = useState(null);

  return (
    <section id="cocktails" className="py-20 sm:py-28 relative">
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 0%, rgba(30,12,5,0.28) 50%, transparent 100%)' }} />

      <div className="section-wrap relative">
        <motion.div className="text-center mb-10 sm:mb-14" initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}>
          <div className="section-label mb-4">Mixology</div>
          <h2 className="section-heading mb-4">Signature <span className="gold-text">Cocktail Recipes</span></h2>
          <p className="section-subheading max-w-xl mx-auto">Master-crafted recipes from our award-winning mixologists</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {cocktailRecipes.map((recipe, idx) => (
            <motion.div
              key={recipe.id}
              className="glass-card glass-card-hover overflow-hidden cursor-pointer"
              initial={{ opacity:0, y:28 }}
              whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => setActive(active === recipe.id ? null : recipe.id)}
            >
              {/* Image */}
              <div className="relative h-48 sm:h-52 overflow-hidden">
                <img src={recipe.image} alt={recipe.name}
                  className="w-full h-full object-cover opacity-72 group-hover:scale-108 transition-transform duration-700"
                  loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F]/90 via-transparent to-transparent" />
                <div className="absolute top-3 right-3 glass-card px-2.5 py-1">
                  <span className="text-[0.62rem] tracking-[0.1em] uppercase text-[#D4A337] font-semibold">{recipe.difficulty}</span>
                </div>
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
                  <Clock className="w-3 h-3 text-[#D4A337]" />
                  <span className="text-[0.68rem] text-[#EDE8DE]/55">{recipe.time}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <span className="tag-pill mb-3">{recipe.spirit}</span>
                <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#EDE8DE] mb-1.5 leading-snug">{recipe.name}</h3>
                <p className="text-[0.65rem] tracking-[0.1em] uppercase text-[#EDE8DE]/35 mb-4">{recipe.glassware}</p>

                {/* Toggle */}
                <button className="flex items-center gap-1.5 text-[0.68rem] tracking-[0.12em] uppercase text-[#D4A337]/60 hover:text-[#D4A337] transition-colors font-semibold">
                  {active === recipe.id ? 'Hide Recipe' : 'View Recipe'}
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${active === recipe.id ? 'rotate-180' : ''}`} />
                </button>

                <motion.div
                  initial={false}
                  animate={{ height: active === recipe.id ? 'auto' : 0, opacity: active === recipe.id ? 1 : 0 }}
                  transition={{ duration: 0.35 }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-[#D4A337]/14 pt-4 mt-4 space-y-4">
                    <div>
                      <h4 className="text-[0.65rem] tracking-[0.2em] uppercase text-[#D4A337] font-semibold mb-2">Ingredients</h4>
                      <ul className="space-y-1.5">
                        {recipe.ingredients.map((ing, i) => (
                          <li key={i} className="flex items-start gap-2 text-[0.72rem] text-[#EDE8DE]/52">
                            <Droplets className="w-3 h-3 text-[#D4A337]/45 mt-0.5 shrink-0" /> {ing}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-[0.65rem] tracking-[0.2em] uppercase text-[#D4A337] font-semibold mb-2">Method</h4>
                      <p className="text-[0.72rem] text-[#EDE8DE]/48 leading-relaxed">{recipe.method}</p>
                    </div>
                    <div className="text-[0.65rem] tracking-[0.08em] text-[#D4A337]/45 font-semibold">Garnish: {recipe.garnish}</div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
