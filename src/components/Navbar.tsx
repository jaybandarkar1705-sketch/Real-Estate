import { useEffect, useState } from 'react';
import { Bookmark, Calendar, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BRAND } from '../styles/tokens';
import { cn } from '../utils/cn';

export type CurrencyMode = 'INR' | 'USD';

interface NavbarProps {
  currency: CurrencyMode;
  onToggleCurrency: () => void;
  shortlistCount: number;
  onOpenShortlist: () => void;
  onScheduleVisit: () => void;
}

const NAV_LINKS = [
  { label: 'Properties', href: '#portfolio' },
  { label: 'About', href: '#about' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({
  currency,
  onToggleCurrency,
  shortlistCount,
  onOpenShortlist,
  onScheduleVisit,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-[#E5DEC9] bg-white/95 py-3.5 text-charcoal shadow-[0_8px_30px_rgba(21,21,21,0.06)] backdrop-blur-md'
          : 'border-b border-white/15 bg-charcoal/35 py-4 text-white backdrop-blur-md'
      )}
    >
      <div className="editorial-container flex items-center justify-between gap-3 sm:gap-4">
        <a href="#top" className="group flex min-w-0 items-center gap-2.5 sm:gap-3 focus:outline-none">
          <div
            className={cn(
              'flex h-8 w-8 shrink-0 items-center justify-center border font-serif text-base transition sm:h-9 sm:w-9 sm:text-lg',
              scrolled
                ? 'border-gold-dark/70 bg-ivory-light text-charcoal group-hover:bg-gold/15'
                : 'border-gold-light/70 bg-charcoal/50 text-white group-hover:bg-gold/20'
            )}
          >
            E
          </div>
          <div className="min-w-0 leading-none">
            <div className="truncate font-serif text-[15px] tracking-[0.16em] sm:text-xl sm:tracking-[0.22em]">
              {BRAND.name}
            </div>
            <div
              className={cn(
                'mt-1 hidden truncate text-[9px] uppercase tracking-[0.22em] sm:block sm:tracking-[0.26em]',
                scrolled ? 'text-gold-dark' : 'text-gold-light'
              )}
            >
              {BRAND.studio}
            </div>
          </div>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                'text-xs font-medium uppercase tracking-[0.2em] transition',
                scrolled ? 'text-charcoal/75 hover:text-gold-dark' : 'text-white/85 hover:text-gold-light'
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onToggleCurrency}
            aria-label="Toggle valuation currency"
            className={cn(
              'hidden items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] transition sm:inline-flex',
              scrolled
                ? 'border-[#DCD3C4] bg-ivory-light text-charcoal hover:border-gold-dark'
                : 'border-white/30 bg-charcoal/40 text-white hover:border-gold-light'
            )}
          >
            <span
              className={cn(
                currency === 'INR'
                  ? scrolled
                    ? 'font-semibold text-gold-dark'
                    : 'font-semibold text-gold-light'
                  : 'opacity-55'
              )}
            >
              ₹ Cr
            </span>
            <span className="opacity-35">/</span>
            <span
              className={cn(
                currency === 'USD'
                  ? scrolled
                    ? 'font-semibold text-gold-dark'
                    : 'font-semibold text-gold-light'
                  : 'opacity-55'
              )}
            >
              $ M
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenShortlist}
            aria-label={`Open saved shortlist (${shortlistCount})`}
            className={cn(
              'inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs uppercase tracking-[0.15em] transition sm:min-h-[38px] sm:px-3 sm:gap-2',
              scrolled
                ? 'border-[#DCD3C4] bg-ivory-light text-charcoal hover:border-gold-dark'
                : 'border-white/30 bg-charcoal/40 text-white hover:border-gold-light'
            )}
          >
            <Bookmark className={cn('h-3.5 w-3.5', scrolled ? 'text-gold-dark' : 'text-gold-light')} />
            <span className="hidden sm:inline">Shortlist</span>
            <span
              className={cn(
                'inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px] font-semibold',
                scrolled ? 'bg-charcoal text-white' : 'bg-gold text-charcoal'
              )}
            >
              {shortlistCount}
            </span>
          </button>

          <button
            type="button"
            onClick={onScheduleVisit}
            className="hidden items-center gap-2 bg-gold px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal transition hover:bg-gold-light sm:inline-flex"
          >
            <Calendar className="h-3.5 w-3.5" />
            Schedule a Visit
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={cn(
              'inline-flex h-11 w-11 items-center justify-center border lg:hidden',
              scrolled ? 'border-[#DCD3C4] text-charcoal' : 'border-white/35 text-white'
            )}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-[#E5DEC9] bg-white text-charcoal lg:hidden"
          >
            <div className="editorial-container flex flex-col gap-1 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center border-b border-[#EFEAE0] text-xs font-medium uppercase tracking-[0.22em] text-charcoal/85 transition hover:text-gold-dark"
                >
                  {link.label}
                </a>
              ))}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3">
                <button
                  type="button"
                  onClick={onToggleCurrency}
                  className="min-h-[44px] rounded-full border border-[#DCD3C4] px-4 py-2 text-xs uppercase tracking-[0.18em] text-charcoal"
                >
                  Currency: {currency === 'INR' ? '₹ Crore' : '$ Million'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onScheduleVisit();
                  }}
                  className="min-h-[44px] flex-1 bg-gold px-4 py-2 text-center text-xs font-semibold uppercase tracking-[0.18em] text-charcoal sm:flex-none"
                >
                  Schedule a Visit
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
