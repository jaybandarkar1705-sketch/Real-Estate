import { ArrowRight, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import { BRAND, EASING } from '../styles/tokens';
import { PropertyImage } from './PropertyImage';

interface HeroSectionProps {
  onExploreProperties: () => void;
  onScheduleVisit: () => void;
}

export function HeroSection({ onExploreProperties, onScheduleVisit }: HeroSectionProps) {
  return (
    <section
      id="top"
      aria-label="ESTORA REALTY Hero"
      className="relative flex min-h-[82vh] items-end overflow-hidden bg-charcoal pt-24 pb-12 sm:min-h-[90vh] sm:items-center sm:py-32"
    >
      {/* Full-bleed realistic villa exterior photograph */}
      <div className="absolute inset-0">
        <PropertyImage
          src="/images/signature-pavilion.jpg"
          alt="Luxury coastal architectural villa pavilion with illuminated terrace and infinity pool"
          loading="eager"
          objectPosition="center"
          fallbackLabel={BRAND.name}
        />
      </div>

      {/* Subtle architectural gradient scrim for crisp text legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/45 to-charcoal/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-charcoal/30" />

      <div className="editorial-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASING.luxury }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-light">
            <span className="inline-block h-px w-8 bg-gold-light" />
            <span>{BRAND.name} · Curated Residences</span>
          </div>

          <h1 className="mt-4 font-serif text-[2.2rem] font-light leading-[1.08] tracking-tight text-white sm:mt-5 sm:text-6xl lg:text-[4.5rem]">
            {BRAND.tagline}
          </h1>

          <p className="mt-4 max-w-xl text-sm font-light leading-relaxed text-ivory/90 sm:mt-5 sm:text-lg">
            {BRAND.subTagline}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <button
              type="button"
              onClick={onExploreProperties}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-gold px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-charcoal transition hover:bg-gold-light sm:w-auto sm:px-7"
            >
              Explore Properties
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onScheduleVisit}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 border border-white/60 bg-charcoal/40 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-white backdrop-blur-sm transition hover:border-gold-light hover:bg-charcoal/60 hover:text-gold-light sm:w-auto sm:px-7"
            >
              <Calendar className="h-4 w-4" />
              Schedule a Visit
            </button>
          </div>
        </motion.div>

        {/* Quiet architectural highlights footer strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-14 hidden max-w-2xl grid-cols-3 gap-8 border-t border-white/20 pt-6 text-ivory/85 sm:grid"
        >
          <div>
            <div className="font-serif text-2xl text-white">14+</div>
            <div className="mt-0.5 text-[11px] uppercase tracking-[0.2em] text-ivory/70">
              Private Mandates
            </div>
          </div>
          <div>
            <div className="font-serif text-2xl text-white">4 Enclaves</div>
            <div className="mt-0.5 text-[11px] uppercase tracking-[0.2em] text-ivory/70">
              Coast, City & Hills
            </div>
          </div>
          <div>
            <div className="font-serif text-2xl text-white">100%</div>
            <div className="mt-0.5 text-[11px] uppercase tracking-[0.2em] text-ivory/70">
              Verified Title & Design
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
