import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Check,
  Compass,
  MapPin,
  MessageCircle,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { Estate } from '../data/estates';
import { BRAND, EASING } from '../styles/tokens';
import { cn } from '../utils/cn';
import { CurrencyMode } from './Navbar';
import { formatEstatePrice } from './PortfolioSection';
import { PropertyImage } from './PropertyImage';

interface PropertyModalProps {
  estate: Estate | null;
  currency: CurrencyMode;
  isSaved: boolean;
  onToggleShortlist: (estateId: string) => void;
  onClose: () => void;
  onScheduleVisit: (estateName: string) => void;
}

export function PropertyModal({
  estate,
  currency,
  isSaved,
  onToggleShortlist,
  onClose,
  onScheduleVisit,
}: PropertyModalProps) {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  useEffect(() => {
    setActivePhotoIndex(0);
  }, [estate?.id]);

  useEffect(() => {
    if (!estate) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [estate, onClose]);

  const gallery = estate
    ? [{ label: 'Exterior', src: estate.image }, ...estate.gallery]
    : [];
  const activePhoto = gallery[activePhotoIndex] ?? gallery[0];

  const whatsappUrl = estate
    ? `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
        `Hello Estora Concierge, I would like the private dossier and viewing availability for ${estate.name} (${estate.location}).`
      )}`
    : '#';

  return (
    <AnimatePresence>
      {estate && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-estate-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/75 p-2 backdrop-blur-sm sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.35, ease: EASING.luxury }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto border border-[#DFD7C8] bg-white text-charcoal shadow-2xl"
          >
            {/* Active Gallery Hero Photo */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory sm:aspect-[16/9] lg:aspect-[16/8]">
              {activePhoto && (
                <PropertyImage
                  src={activePhoto.src}
                  alt={`${estate.name} — ${activePhoto.label}`}
                  loading="eager"
                  objectPosition="center"
                  fallbackLabel={estate.name}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent sm:from-charcoal/75 sm:via-charcoal/15" />

              <button
                type="button"
                onClick={onClose}
                aria-label="Close property details"
                className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center bg-white/95 text-charcoal shadow-md transition hover:bg-gold hover:text-charcoal sm:right-4 sm:top-4"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Desktop & Tablet Overlay Title */}
              <div className="absolute bottom-5 left-6 right-6 hidden justify-between gap-4 text-white sm:flex sm:items-end">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="bg-gold px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal">
                      {estate.category}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-ivory/90">
                      {estate.status} · {estate.year}
                    </span>
                  </div>
                  <h2 id="modal-estate-title" className="mt-2 font-serif text-3xl font-light sm:text-5xl">
                    {estate.name}
                  </h2>
                  <div className="mt-1 flex items-center gap-2 text-xs text-ivory/85">
                    <MapPin className="h-3.5 w-3.5 text-gold-light" />
                    <span>{estate.location}</span>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-[10px] uppercase tracking-[0.22em] text-ivory/80">
                    Guide Price
                  </div>
                  <div className="font-serif text-3xl text-gold-light sm:text-4xl">
                    {formatEstatePrice(estate, currency)}
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Clean Header Below Image (prevents text collision with Close button at 320px-430px) */}
            <div className="border-b border-[#EAE3D7] bg-white p-4 sm:hidden">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="bg-gold px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal">
                  {estate.category}
                </span>
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#6B645A]">
                  {estate.status} · {estate.year}
                </span>
              </div>
              <div className="mt-2.5 flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="font-serif text-2xl font-normal text-charcoal">{estate.name}</h2>
                  <div className="mt-1 flex items-center gap-1.5 text-xs text-[#57524A]">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-dark" />
                    <span className="truncate">{estate.location}</span>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <div className="text-[9px] uppercase tracking-[0.18em] text-[#7A7368]">
                    Guide Price
                  </div>
                  <div className="font-serif text-2xl text-gold-dark">
                    {formatEstatePrice(estate, currency)}
                  </div>
                </div>
              </div>
            </div>

            {/* Interior & Exterior Gallery Strip */}
            <div className="flex items-center gap-2.5 overflow-x-auto border-b border-[#EAE3D7] bg-ivory-light px-4 py-3 sm:gap-3 sm:px-6 sm:py-3.5">
              {gallery.map((photo, idx) => {
                const active = idx === activePhotoIndex;
                return (
                  <button
                    key={`${photo.label}-${idx}`}
                    type="button"
                    onClick={() => setActivePhotoIndex(idx)}
                    className={cn(
                      'group flex min-h-[48px] shrink-0 items-center gap-2 border p-1 pr-3 text-left transition sm:gap-2.5',
                      active
                        ? 'border-charcoal bg-white shadow-sm'
                        : 'border-[#DFD7C8] bg-white/60 hover:border-gold-dark'
                    )}
                  >
                    <PropertyImage
                      src={photo.src}
                      alt={photo.label}
                      loading="eager"
                      objectPosition="center"
                      fallbackLabel={photo.label}
                      className="h-10 w-14 sm:h-11 sm:w-16"
                    />
                    <span className="whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.14em] text-charcoal sm:tracking-[0.16em]">
                      {photo.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Body Content */}
            <div className="grid gap-8 p-4 sm:gap-10 sm:p-8 lg:grid-cols-12 lg:p-10">
              <div className="space-y-8 lg:col-span-7">
                <div>
                  <div className="editorial-eyebrow">Residence Overview</div>
                  <p className="mt-3 text-sm leading-relaxed text-[#423E38] sm:text-base">
                    {estate.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 border-y border-[#E6DFD3] py-5 sm:grid-cols-4">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.18em] text-[#7A7368]">
                      Built-Up Area
                    </div>
                    <div className="mt-1 font-serif text-xl text-charcoal">
                      {estate.builtUpSqFt.toLocaleString()} sf
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.18em] text-[#7A7368]">
                      Land Parcel
                    </div>
                    <div className="mt-1 font-serif text-xl text-charcoal">
                      {estate.plotSqFt.toLocaleString()} sf
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.18em] text-[#7A7368]">
                      Rooms
                    </div>
                    <div className="mt-1 font-serif text-xl text-charcoal">
                      {estate.bedrooms} Bed / {estate.bathrooms} Bath
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.18em] text-[#7A7368]">
                      Architect
                    </div>
                    <div className="mt-1 text-xs font-medium text-charcoal">{estate.architect}</div>
                  </div>
                </div>

                <div>
                  <div className="editorial-eyebrow">Key Highlights</div>
                  <ul className="mt-4 space-y-2.5">
                    {estate.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-[#3F3B35]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="editorial-eyebrow">Finishes & Materials</div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {estate.materials.map((mat) => (
                      <span
                        key={mat}
                        className="border border-[#DFD7C8] bg-ivory-light px-3 py-1.5 text-xs text-charcoal"
                      >
                        {mat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Dimensions & Actions */}
              <div className="space-y-6 lg:col-span-5">
                <div className="border border-[#E6DFD3] bg-ivory-light p-6">
                  <div className="flex items-center justify-between">
                    <span className="editorial-eyebrow">Principal Spaces</span>
                    <Compass className="h-4 w-4 text-gold-dark" />
                  </div>
                  <div className="mt-1 text-xs text-[#6B645A]">{estate.orientation}</div>

                  <div className="mt-5 space-y-3 border-t border-[#E6DFD3] pt-4">
                    {estate.rooms.map((room) => (
                      <div
                        key={room.label}
                        className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs"
                      >
                        <span className="text-[#57524A]">{room.label}</span>
                        <span className="font-mono font-medium text-charcoal">{room.dimension}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => onScheduleVisit(estate.name)}
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 bg-charcoal px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-gold hover:text-charcoal"
                  >
                    Schedule a Visit
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex min-h-[46px] w-full items-center justify-center gap-2 border border-gold-dark/50 bg-ivory-light px-5 py-3 text-xs font-medium uppercase tracking-[0.18em] text-charcoal transition hover:border-gold-dark hover:bg-gold/15"
                  >
                    <MessageCircle className="h-4 w-4 text-gold-dark" />
                    WhatsApp Concierge
                  </a>

                  <button
                    type="button"
                    onClick={() => onToggleShortlist(estate.id)}
                    className={cn(
                      'flex min-h-[46px] w-full items-center justify-center gap-2 border px-5 py-3 text-xs font-medium uppercase tracking-[0.18em] transition',
                      isSaved
                        ? 'border-gold-dark bg-gold/15 text-charcoal'
                        : 'border-[#DED6C8] text-charcoal/80 hover:border-charcoal'
                    )}
                  >
                    <Bookmark className={cn('h-4 w-4', isSaved && 'fill-current text-gold-dark')} />
                    {isSaved ? 'Saved In Shortlist' : 'Add To Shortlist'}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
