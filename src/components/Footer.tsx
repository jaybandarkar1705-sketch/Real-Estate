import { BRAND } from '../styles/tokens';

export function Footer() {
  return (
    <footer className="border-t border-charcoal bg-charcoal py-16 text-ivory">
      <div className="editorial-container">
        <div className="grid gap-10 border-b border-white/15 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-gold/70 font-serif text-lg text-white">
                E
              </div>
              <div className="min-w-0">
                <div className="font-serif text-lg tracking-[0.18em] text-white sm:text-xl sm:tracking-[0.22em]">
                  {BRAND.name}
                </div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-gold-light sm:tracking-[0.26em]">
                  {BRAND.studio}
                </div>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-xs leading-relaxed text-ivory/75">
              {BRAND.tagline} {BRAND.subTagline} Private architectural real estate advisory across coastal estates, sky penthouses, and highland sanctuaries.
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="text-[10px] uppercase tracking-[0.24em] text-gold-light">Navigation</div>
            <ul className="mt-4 space-y-1 text-xs text-ivory/80">
              <li>
                <a href="#portfolio" className="inline-block py-1.5 transition hover:text-gold-light">
                  Featured Properties
                </a>
              </li>
              <li>
                <a href="#about" className="inline-block py-1.5 transition hover:text-gold-light">
                  About Us
                </a>
              </li>
              <li>
                <a href="#why-us" className="inline-block py-1.5 transition hover:text-gold-light">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#destinations" className="inline-block py-1.5 transition hover:text-gold-light">
                  Destinations
                </a>
              </li>
              <li>
                <a href="#services" className="inline-block py-1.5 transition hover:text-gold-light">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#contact" className="inline-block py-1.5 transition hover:text-gold-light">
                  Contact & Private Viewing
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="text-[10px] uppercase tracking-[0.24em] text-gold-light">Private Office</div>
            <p className="mt-4 text-xs leading-relaxed text-ivory/80">{BRAND.officeAddress}</p>
            <p className="mt-2 text-xs text-ivory/75">{BRAND.contactPhone}</p>
            <p className="mt-1 break-all text-xs text-ivory/75">{BRAND.contactEmail}</p>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 text-[11px] text-ivory/55 sm:flex-row sm:items-center">
          <div>
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </div>
          <div>Curated Luxury Real Estate & Private Advisory</div>
        </div>
      </div>
    </footer>
  );
}
