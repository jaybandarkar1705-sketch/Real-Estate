import { useState } from 'react';
import { ArrowRight, Clock, Compass, Sun } from 'lucide-react';
import { motion } from 'framer-motion';
import { DESTINATIONS } from '../data/content';
import { EstateCategory } from '../data/estates';
import { EASING } from '../styles/tokens';
import { cn } from '../utils/cn';

interface DestinationsSectionProps {
  onFilterPortfolio: (category: EstateCategory) => void;
}

const ENCLAVE_CATEGORY_MAP: Record<string, EstateCategory> = {
  alibaug: 'Coastal Villa',
  worli: 'Sky Penthouse',
  goa: 'Heritage Estate',
  nilgiris: 'Ridge Sanctuary',
};

export function DestinationsSection({ onFilterPortfolio }: DestinationsSectionProps) {
  const [selectedId, setSelectedId] = useState(DESTINATIONS[0].id);
  const selected = DESTINATIONS.find((d) => d.id === selectedId) ?? DESTINATIONS[0];

  return (
    <section
      id="destinations"
      className="scroll-mt-20 border-t border-[#EAE3D7] bg-ivory-light py-16 text-charcoal sm:py-24 lg:py-32"
    >
      <div className="editorial-container">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="editorial-eyebrow flex items-center gap-3">
              <span className="inline-block h-px w-8 bg-gold-dark" />
              <span>Destinations</span>
            </div>
            <h2 className="mt-4 font-serif text-4xl font-light leading-[1.08] text-charcoal sm:text-5xl">
              Curated Enclaves Across Coast, City & Ridge.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#57524A]">
            Explore our core residential geographies—chosen for micro-climate, connectivity, and lasting scarcity.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Destination List */}
          <div className="divide-y divide-[#DFD7C8] border-y border-[#DFD7C8] lg:col-span-5">
            {DESTINATIONS.map((enclave, idx) => {
              const active = enclave.id === selected.id;
              return (
                <button
                  key={enclave.id}
                  type="button"
                  onClick={() => setSelectedId(enclave.id)}
                  className={cn(
                    'group flex min-h-[76px] w-full items-center justify-between px-3 py-5 text-left transition sm:px-4 sm:py-6',
                    active ? 'bg-white shadow-sm' : 'hover:bg-white/60'
                  )}
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-medium text-gold-dark">
                        0{idx + 1}
                      </span>
                      <span className="text-[11px] uppercase tracking-[0.18em] text-[#7A7368]">
                        {enclave.inventoryCount}
                      </span>
                    </div>
                    <h3
                      className={cn(
                        'mt-1.5 font-serif text-2xl transition sm:text-3xl',
                        active ? 'text-charcoal' : 'text-charcoal/70 group-hover:text-charcoal'
                      )}
                    >
                      {enclave.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#6B645A]">{enclave.subtitle}</p>
                  </div>
                  <ArrowRight
                    className={cn(
                      'h-4 w-4 shrink-0 transition',
                      active ? 'translate-x-1 text-gold-dark' : 'text-[#A89F92] group-hover:text-charcoal'
                    )}
                  />
                </button>
              );
            })}
          </div>

          {/* Selected Destination Card */}
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASING.luxury }}
            className="flex flex-col justify-between border border-[#DFD7C8] bg-white p-5 shadow-[0_16px_45px_rgba(21,21,21,0.05)] sm:p-10 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EAE3D7] pb-6">
                <div>
                  <div className="editorial-eyebrow">Destination Overview</div>
                  <h3 className="mt-2 font-serif text-3xl font-light text-charcoal sm:text-4xl">
                    {selected.name}
                  </h3>
                </div>
                <div className="text-left sm:text-right">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[#7A7368]">
                    Typical Price Range
                  </div>
                  <div className="mt-1 font-serif text-2xl text-gold-dark">{selected.priceRange}</div>
                </div>
              </div>

              <p className="mt-6 text-sm leading-relaxed text-[#423E38] sm:text-base">
                {selected.summary}
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="border border-[#EAE3D7] bg-ivory-light p-4">
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                    <Clock className="h-3.5 w-3.5" />
                    Connectivity
                  </div>
                  <div className="mt-2 text-sm text-charcoal">{selected.travelTime}</div>
                </div>
                <div className="border border-[#EAE3D7] bg-ivory-light p-4">
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                    <Sun className="h-3.5 w-3.5" />
                    Climate & Setting
                  </div>
                  <div className="mt-2 text-sm text-charcoal">{selected.climate}</div>
                </div>
              </div>

              <div className="mt-7">
                <div className="text-[10px] uppercase tracking-[0.22em] text-[#7A7368]">
                  Location Highlights
                </div>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {selected.highlights.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 border border-[#DFD7C8] bg-ivory-light px-3.5 py-1.5 text-xs text-charcoal"
                    >
                      <Compass className="h-3 w-3 text-gold-dark" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#EAE3D7] pt-6">
              <span className="text-xs text-[#6B645A]">{selected.inventoryCount} available</span>
              <button
                type="button"
                onClick={() => onFilterPortfolio(ENCLAVE_CATEGORY_MAP[selected.id] ?? 'All')}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 bg-charcoal px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-gold hover:text-charcoal sm:w-auto"
              >
                Explore Category
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
