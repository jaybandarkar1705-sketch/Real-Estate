import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bath,
  BedDouble,
  Bookmark,
  MapPin,
  Maximize2,
  SlidersHorizontal,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { ESTATES, Estate, EstateCategory } from '../data/estates';
import { EASING } from '../styles/tokens';
import { cn } from '../utils/cn';
import type { CurrencyMode } from './Navbar';
import { PropertyImage } from './PropertyImage';

interface PortfolioSectionProps {
  currency: CurrencyMode;
  shortlistIds: string[];
  onToggleShortlist: (estateId: string) => void;
  onSelectEstate: (estate: Estate) => void;
  activeCategory: EstateCategory;
  onChangeCategory: (category: EstateCategory) => void;
}

const CATEGORIES: EstateCategory[] = [
  'All',
  'Coastal Villa',
  'Sky Penthouse',
  'Heritage Estate',
  'Ridge Sanctuary',
];

type SortMode = 'curated' | 'price-desc' | 'area-desc';

export function formatEstatePrice(estate: Estate, currency: CurrencyMode): string {
  if (currency === 'INR') {
    return `₹${estate.priceInrCr} Cr`;
  }
  return `$${estate.priceUsdM.toFixed(1)}M`;
}

export function PortfolioSection({
  currency,
  shortlistIds,
  onToggleShortlist,
  onSelectEstate,
  activeCategory,
  onChangeCategory,
}: PortfolioSectionProps) {
  const [sortMode, setSortMode] = useState<SortMode>('curated');

  const visibleEstates = useMemo(() => {
    const filtered =
      activeCategory === 'All'
        ? [...ESTATES]
        : ESTATES.filter((estate) => estate.category === activeCategory);

    if (sortMode === 'price-desc') {
      return filtered.sort((a, b) => b.priceInrCr - a.priceInrCr);
    }
    if (sortMode === 'area-desc') {
      return filtered.sort((a, b) => b.builtUpSqFt - a.builtUpSqFt);
    }
    return filtered;
  }, [activeCategory, sortMode]);

  return (
    <section id="portfolio" className="scroll-mt-20 bg-white py-16 text-charcoal sm:py-24 lg:py-32">
      <div className="editorial-container">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="editorial-eyebrow flex items-center gap-3">
              <span className="inline-block h-px w-8 bg-gold-dark" />
              <span>Curated Portfolio</span>
            </div>
            <h2 className="mt-4 font-serif text-4xl font-light leading-[1.08] text-charcoal sm:text-5xl">
              Featured Luxury Residences
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#57524A]">
            Every residence in our portfolio is vetted for architectural integrity, natural light, privacy, and enduring investment provenance.
          </p>
        </div>

        {/* Category Filter Tabs & Sort Bar */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-y border-[#E6DFD3] py-5 md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Estate Categories">
            {CATEGORIES.map((category) => {
              const active = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onChangeCategory(category)}
                  className={cn(
                    'min-h-[42px] px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition sm:px-4 sm:text-xs sm:tracking-[0.18em]',
                    active
                      ? 'bg-charcoal text-white'
                      : 'border border-[#DED6C8] bg-ivory-light text-charcoal/75 hover:border-gold-dark hover:text-charcoal'
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex w-full items-center gap-3 md:w-auto">
            <SlidersHorizontal className="h-4 w-4 shrink-0 text-gold-dark" />
            <label htmlFor="portfolio-sort" className="sr-only">
              Sort portfolio
            </label>
            <select
              id="portfolio-sort"
              value={sortMode}
              onChange={(e) => setSortMode(e.target.value as SortMode)}
              className="min-h-[42px] w-full border border-[#DED6C8] bg-ivory-light px-3.5 py-2 text-xs font-medium uppercase tracking-[0.16em] text-charcoal focus:border-gold-dark focus:outline-none md:w-auto"
            >
              <option value="curated">Curated Order</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="area-desc">Area: Largest Sq Ft</option>
            </select>
          </div>
        </div>

        {/* Property Cards */}
        <div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {visibleEstates.map((estate, idx) => {
            const isSaved = shortlistIds.includes(estate.id);

            return (
              <motion.article
                key={estate.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.55, delay: idx * 0.05, ease: EASING.luxury }}
                className="group flex flex-col border border-[#E6DFD3] bg-ivory-light/50 transition duration-300 hover:border-gold-dark/60 hover:bg-white hover:shadow-[0_20px_50px_rgba(21,21,21,0.08)]"
              >
                {/* Authentic Exterior Photo */}
                <div className="relative aspect-[16/10] overflow-hidden bg-ivory">
                  <PropertyImage
                    src={estate.image}
                    alt={`${estate.name} in ${estate.location}`}
                    loading="lazy"
                    objectPosition="center"
                    fallbackLabel={estate.name}
                    className="transition duration-700 ease-luxury group-hover:scale-[1.03]"
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/45 via-transparent to-transparent" />

                  <div className="absolute left-4 top-4 flex items-center gap-2">
                    <span className="bg-white/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal shadow-sm">
                      {estate.category}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleShortlist(estate.id)}
                    aria-label={
                      isSaved
                        ? `Remove ${estate.name} from shortlist`
                        : `Save ${estate.name} to shortlist`
                    }
                    className={cn(
                      'absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full border shadow-sm transition sm:right-4 sm:top-4',
                      isSaved
                        ? 'border-gold bg-gold text-charcoal'
                        : 'border-white/70 bg-white/90 text-charcoal hover:border-gold-dark hover:text-gold-dark'
                    )}
                  >
                    <Bookmark className={cn('h-4 w-4', isSaved && 'fill-current')} />
                  </button>

                  <div className="absolute bottom-3.5 right-4">
                    <span className="bg-charcoal/85 px-3 py-1.5 font-serif text-lg text-white backdrop-blur-sm">
                      {formatEstatePrice(estate, currency)}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-gold-dark">
                        {estate.status}
                      </span>
                      <span className="text-xs text-[#6B645A]">{estate.year}</span>
                    </div>

                    <h3 className="mt-1.5 font-serif text-2xl font-normal text-charcoal sm:text-[1.75rem]">
                      {estate.name}
                    </h3>

                    <div className="mt-1.5 flex items-center gap-1.5 text-xs text-[#57524A]">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-dark" />
                      <span>{estate.location}</span>
                    </div>

                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#57524A]">
                      {estate.tagline}.
                    </p>
                  </div>

                  <div className="mt-6">
                    <div className="grid grid-cols-[1fr_1fr_1.35fr] gap-2 border-y border-[#E6DFD3] py-3.5 text-xs">
                      <div className="min-w-0">
                        <span className="block text-[10px] uppercase tracking-[0.14em] text-[#7A7368]">
                          Beds
                        </span>
                        <span className="mt-1 inline-flex items-center gap-1 font-medium text-charcoal">
                          <BedDouble className="h-3.5 w-3.5 shrink-0 text-gold-dark" />
                          {estate.bedrooms}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <span className="block text-[10px] uppercase tracking-[0.14em] text-[#7A7368]">
                          Baths
                        </span>
                        <span className="mt-1 inline-flex items-center gap-1 font-medium text-charcoal">
                          <Bath className="h-3.5 w-3.5 shrink-0 text-gold-dark" />
                          {estate.bathrooms}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <span className="block text-[10px] uppercase tracking-[0.14em] text-[#7A7368]">
                          Area
                        </span>
                        <span className="mt-1 inline-flex items-center gap-1 whitespace-nowrap font-medium text-charcoal">
                          <Maximize2 className="h-3.5 w-3.5 shrink-0 text-gold-dark" />
                          {estate.builtUpSqFt.toLocaleString()} sf
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectEstate(estate)}
                      className="mt-5 flex min-h-[46px] w-full items-center justify-between border border-charcoal bg-transparent px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-charcoal transition hover:bg-charcoal hover:text-white"
                    >
                      <span>View Details</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
