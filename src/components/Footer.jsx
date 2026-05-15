import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter, Youtube, ArrowRight } from 'lucide-react';

const links = {
  Shop:     ['Single Malt Whisky','Fine Wine','Premium Gin','Aged Rum','Tequila & Mezcal','Cognac & Brandy','Gift Sets','Limited Editions'],
  Services: ['Expert Consultation','Gift Engraving','Corporate Gifting','Whisky Club','Cellar Reserve','Tasting Events','Distillery Tours','Cocktail Recipes'],
  Support:  ['Track My Order','Delivery Information','Returns Policy','FAQ','Contact Us','Store Locator','Authenticity Checker','Responsible Drinking'],
  Legal:    ['Privacy Policy','Terms of Service','Cookie Policy','Age Verification Policy','Shipping Policy','Refund Policy','Compliance Statement','Licensing'],
};

const socials = [
  { Icon:Instagram, label:'Instagram' },
  { Icon:Facebook,  label:'Facebook' },
  { Icon:Twitter,   label:'Twitter' },
  { Icon:Youtube,   label:'YouTube' },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden" style={{ background:'#080810', borderTop:'1px solid rgba(212,163,55,0.14)' }}>
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background:'linear-gradient(90deg,transparent,rgba(212,163,55,0.5),transparent)' }} />

      {/* BG texture */}
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage:'repeating-linear-gradient(-45deg,transparent,transparent 50px,rgba(212,163,55,0.015) 50px,rgba(212,163,55,0.015) 100px)' }} />

      <div className="section-wrap relative">
        {/* Main grid */}
        <div className="py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-14">

          {/* Brand column */}
          <div className="lg:col-span-3">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 border border-[#D4A337]/55 flex items-center justify-center rotate-45">
                <span className="-rotate-45 text-[#D4A337] text-base font-serif font-bold">E</span>
              </div>
              <div>
                <div className="font-serif text-2xl font-bold gold-text tracking-[0.18em] leading-none">ELIXIR</div>
                <div className="text-[0.55rem] tracking-[0.38em] text-[#D4A337]/45 uppercase mt-0.5">Premium Spirits</div>
              </div>
            </div>

            <p className="text-[0.78rem] text-[#EDE8DE]/38 leading-relaxed mb-7">
              The world's most trusted destination for rare, authenticated spirits. Curated by masters. Delivered with care. Est. 1887, London.
            </p>

            {/* Contact */}
            <div className="space-y-3 mb-7">
              {[
                { Icon:MapPin, text:'14 Savile Row, Mayfair, London W1S 3PF' },
                { Icon:Phone,  text:'+44 (0) 800 ELIXIR · +1 800 354-9471' },
                { Icon:Mail,   text:'concierge@elixirspirits.com' },
              ].map(({ Icon, text }) => (
                <div key={text} className="flex items-start gap-2.5">
                  <Icon className="w-3.5 h-3.5 text-[#D4A337]/55 mt-0.5 shrink-0" />
                  <span className="text-[0.72rem] text-[#EDE8DE]/38 leading-snug">{text}</span>
                </div>
              ))}
            </div>

            {/* Social */}
            <div className="flex gap-2.5">
              {socials.map(({ Icon, label }) => (
                <motion.a
                  key={label} href="#" aria-label={label}
                  className="w-9 h-9 border border-[#EDE8DE]/10 flex items-center justify-center text-[#EDE8DE]/28 hover:border-[#D4A337]/50 hover:text-[#D4A337] transition-all duration-300"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className="w-3.5 h-3.5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links grid */}
          <div className="lg:col-span-9 grid grid-cols-2 md:grid-cols-4 gap-8">
            {Object.entries(links).map(([heading, items]) => (
              <div key={heading}>
                <h4 className="text-[0.68rem] tracking-[0.28em] uppercase text-[#D4A337] font-semibold mb-5">{heading}</h4>
                <ul className="space-y-2.5">
                  {items.map(link => (
                    <li key={link}>
                      <a href="#" className="text-[0.72rem] text-[#EDE8DE]/32 hover:text-[#D4A337]/75 transition-colors duration-300 group flex items-center gap-1">
                        <span className="w-0 group-hover:w-3 overflow-hidden transition-all duration-300 shrink-0">
                          <ArrowRight className="w-2.5 h-2.5 text-[#D4A337]" />
                        </span>
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Responsible drinking strip */}
        <div className="py-4 sm:py-5 border-t border-b border-[#D4A337]/10">
          <div className="flex flex-wrap justify-center gap-4 sm:gap-8 text-center">
            {[
              { icon:'🔞', text:'Must be 21+ to purchase in the USA' },
              { icon:'🚗', text:'Never drink and drive' },
              { icon:'🍷', text:'Please drink responsibly' },
              { icon:'📞', text:'Drinkaware: 0300 123 1110' },
            ].map(item => (
              <span key={item.text} className="text-[0.68rem] sm:text-[0.72rem] text-[#EDE8DE]/28 flex items-center gap-1.5">
                <span>{item.icon}</span> {item.text}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-5 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[0.65rem] text-[#EDE8DE]/22 tracking-[0.04em] text-center sm:text-left">
            © {new Date().getFullYear()} ELIXIR Premium Spirits Ltd. All rights reserved. Registered in England & Wales No. 00456789.
          </p>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-5">
            {['Privacy','Terms','Cookies','Sitemap'].map(item => (
              <a key={item} href="#" className="text-[0.65rem] text-[#EDE8DE]/22 hover:text-[#D4A337]/55 transition-colors duration-300">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
