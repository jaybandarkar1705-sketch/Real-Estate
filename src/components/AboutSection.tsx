import { motion } from 'framer-motion';
import { EASING } from '../styles/tokens';
import { PropertyImage } from './PropertyImage';

const AGENCY_STATS = [
  { value: '₹2,400 Cr+', label: 'Closed Luxury Mandates' },
  { value: '18+ Years', label: 'Principal Advisory Heritage' },
  { value: '14', label: 'Off-Market Private Estates' },
  { value: '100%', label: 'Title & Structural Diligence' },
];

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-[#EAE3D7] bg-ivory-light py-16 text-charcoal sm:py-24 lg:py-32">
      <div className="editorial-container">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Photo Frame */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: EASING.luxury }}
            className="lg:col-span-6"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-ivory">
              <PropertyImage
                src="/images/about-architecture.jpg"
                alt="Travertine architectural colonnade and reflecting water court"
                loading="lazy"
                objectPosition="center"
              />
            </div>
          </motion.div>

          {/* Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASING.luxury }}
            className="lg:col-span-6"
          >
            <div className="editorial-eyebrow flex items-center gap-3">
              <span className="inline-block h-px w-8 bg-gold-dark" />
              <span>About Us</span>
            </div>

            <h2 className="mt-4 font-serif text-4xl font-light leading-[1.08] text-charcoal sm:text-5xl">
              Representing Architecture Of Rare Provenance.
            </h2>

            <p className="mt-6 text-base leading-relaxed text-[#4A453E]">
              ESTORA REALTY is an independent luxury real estate advisory founded for discerning families, global collectors, and private offices. Rather than operating as a volume portal, we curate a selective portfolio of coastal villas, sky penthouses, heritage compounds, and highland sanctuaries.
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[#5E584F]">
              Every property we represent is personally inspected for light orientation, material craftsmanship, neighborhood tranquility, and long-term architectural value.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-5 border-t border-[#DFD7C8] pt-7 sm:mt-10 sm:gap-8 sm:pt-8">
              {AGENCY_STATS.map((stat) => (
                <div key={stat.label}>
                  <div className="font-serif text-2xl font-normal text-charcoal sm:text-3xl lg:text-4xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs uppercase tracking-[0.16em] text-[#6E675C]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
