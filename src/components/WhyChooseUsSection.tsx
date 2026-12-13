import { Award, Compass, KeyRound, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { EASING } from '../styles/tokens';
import { PropertyImage } from './PropertyImage';

const PILLARS = [
  {
    icon: Compass,
    title: 'Architectural Curation',
    description:
      'We evaluate natural daylighting, floorplan proportion, structural longevity, and landscape integration—not just square footage.',
  },
  {
    icon: KeyRound,
    title: 'Off-Market Access',
    description:
      'Over half of our mandates are placed privately between trusted families before ever reaching public brokerage channels.',
  },
  {
    icon: ShieldCheck,
    title: 'Verified Title & Diligence',
    description:
      'Independent legal counsel, coastal zoning verification, and structural engineering audits precede every acquisition.',
  },
  {
    icon: Award,
    title: 'White-Glove Stewardship',
    description:
      'From private chauffeur and speedboat tours to bespoke interior curation and handover, one partner guides your journey.',
  },
];

const INTERIOR_GALLERY = [
  {
    label: 'Living Salons',
    caption: 'Double-height travertine & daylight',
    src: '/images/villa-living-interior.jpg',
  },
  {
    label: 'Skyline Living',
    caption: 'Corner glazing & twilight vistas',
    src: '/images/prop-skyline-residence.jpg',
  },
  {
    label: 'Arrival Courts',
    caption: 'Reflecting water & timber thresholds',
    src: '/images/villa-entrance.jpg',
  },
  {
    label: 'Infinity Terraces',
    caption: 'Seamless coastal horizon decks',
    src: '/images/prop-grand-penthouse.jpg',
  },
];

export function WhyChooseUsSection() {
  return (
    <section id="why-us" className="scroll-mt-20 border-t border-[#EAE3D7] bg-white py-16 text-charcoal sm:py-24 lg:py-32">
      <div className="editorial-container">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="editorial-eyebrow flex items-center gap-3">
              <span className="inline-block h-px w-8 bg-gold-dark" />
              <span>Why Choose Estora</span>
            </div>
            <h2 className="mt-4 font-serif text-4xl font-light leading-[1.08] text-charcoal sm:text-5xl">
              Quiet Rigor Across Every Detail Of Living.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#57524A]">
            Our advisory bridges architectural discernment, discreet representation, and thorough legal clarity.
          </p>
        </div>

        {/* 4 Value Pillars */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: EASING.luxury }}
                className="border border-[#E6DFD3] bg-ivory-light/55 p-7 transition hover:border-gold-dark/55 hover:bg-ivory-light"
              >
                <div className="flex h-10 w-10 items-center justify-center border border-gold-dark/40 bg-white text-gold-dark">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-normal text-charcoal">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#57524A]">{pillar.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Authentic Interior & Pool Lifestyle Photography Strip */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {INTERIOR_GALLERY.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: EASING.luxury }}
              className="group overflow-hidden border border-[#EAE3D7] bg-ivory-light"
            >
              <div className="aspect-[4/3] overflow-hidden bg-ivory">
                <PropertyImage
                  src={item.src}
                  alt={item.label}
                  loading="lazy"
                  objectPosition="center"
                  className="transition duration-700 ease-luxury group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                  {item.label}
                </div>
                <div className="mt-1 text-xs text-[#57524A]">{item.caption}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
