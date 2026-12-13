import { ArrowRight, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { ESTATES, Estate } from '../data/estates';
import { EASING } from '../styles/tokens';
import { CurrencyMode } from './Navbar';
import { formatEstatePrice } from './PortfolioSection';
import { PropertyImage } from './PropertyImage';

interface ShortlistDrawerProps {
  open: boolean;
  shortlistIds: string[];
  currency: CurrencyMode;
  onClose: () => void;
  onRemove: (estateId: string) => void;
  onInspectEstate: (estate: Estate) => void;
  onRequestShortlistDossier: (estateNames: string[]) => void;
}

export function ShortlistDrawer({
  open,
  shortlistIds,
  currency,
  onClose,
  onRemove,
  onInspectEstate,
  onRequestShortlistDossier,
}: ShortlistDrawerProps) {
  const savedEstates = ESTATES.filter((e) => shortlistIds.includes(e.id));

  const combinedValue =
    currency === 'INR'
      ? `₹${savedEstates.reduce((acc, e) => acc + e.priceInrCr, 0)} Cr`
      : `$${savedEstates.reduce((acc, e) => acc + e.priceUsdM, 0).toFixed(1)}M`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Saved Properties Shortlist"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-charcoal/60 backdrop-blur-sm"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: EASING.luxury }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col border-l border-[#E6DFD3] bg-white text-charcoal shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#EAE3D7] px-4 py-4 sm:px-6 sm:py-5">
              <div className="min-w-0 pr-3">
                <div className="editorial-eyebrow">Saved Properties</div>
                <h3 className="mt-1 font-serif text-xl text-charcoal sm:text-2xl">
                  {savedEstates.length} {savedEstates.length === 1 ? 'Residence' : 'Residences'} Shortlisted
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close shortlist drawer"
                className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#DED6C8] text-charcoal hover:border-charcoal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              {savedEstates.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="font-serif text-2xl text-charcoal">Your shortlist is empty.</p>
                  <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#6B645A]">
                    Bookmark properties from the portfolio to compare specifications and arrange a combined private viewing.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {savedEstates.map((estate) => (
                    <div
                      key={estate.id}
                      className="flex gap-3 border border-[#E6DFD3] bg-ivory-light/70 p-3 sm:gap-4 sm:p-3.5"
                    >
                      <div className="h-20 w-20 shrink-0 overflow-hidden bg-ivory sm:w-24">
                        <PropertyImage
                          src={estate.image}
                          alt={estate.name}
                          loading="lazy"
                          objectPosition="center"
                          fallbackLabel={estate.name}
                        />
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                onClose();
                                onInspectEstate(estate);
                              }}
                              className="min-h-[36px] truncate text-left font-serif text-lg text-charcoal hover:text-gold-dark"
                            >
                              {estate.name}
                            </button>
                            <button
                              type="button"
                              onClick={() => onRemove(estate.id)}
                              aria-label={`Remove ${estate.name}`}
                              className="-mr-1.5 -mt-1 flex h-10 w-10 shrink-0 items-center justify-center text-[#8B8378] hover:text-charcoal"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <div className="truncate text-xs text-[#6B645A]">{estate.location}</div>
                        </div>
                        <div className="mt-2 flex items-center justify-between text-xs">
                          <span className="text-[#6B645A]">
                            {estate.builtUpSqFt.toLocaleString()} sq ft
                          </span>
                          <span className="font-serif text-base font-medium text-gold-dark">
                            {formatEstatePrice(estate, currency)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {savedEstates.length > 0 && (
              <div className="border-t border-[#EAE3D7] bg-ivory-light p-4 sm:p-6">
                <div className="flex items-center justify-between gap-2 text-xs uppercase tracking-[0.16em] sm:tracking-[0.18em]">
                  <span className="text-[#6B645A]">Combined Portfolio Value</span>
                  <span className="shrink-0 font-serif text-xl font-medium text-charcoal">
                    {combinedValue}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onRequestShortlistDossier(savedEstates.map((e) => e.name));
                  }}
                  className="mt-4 flex min-h-[48px] w-full items-center justify-center gap-2 bg-charcoal px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-gold hover:text-charcoal"
                >
                  Schedule Shortlist Visit
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
