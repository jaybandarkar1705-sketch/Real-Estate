import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import { ESTATES } from '../data/estates';
import { BRAND, EASING } from '../styles/tokens';
import { cn } from '../utils/cn';

interface ConciergeSectionProps {
  preselectedResidence: string;
}

type ViewingFormat = 'Private On-Site Viewing' | 'Private Video Tour' | 'Chauffeur / Jetty Arrival';

export function ConciergeSection({ preselectedResidence }: ConciergeSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [residence, setResidence] = useState(preselectedResidence || ESTATES[0].name);
  const [format, setFormat] = useState<ViewingFormat>('Private On-Site Viewing');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedResidence) {
      setResidence(preselectedResidence);
      setSubmittedRef(null);
    }
  }, [preselectedResidence]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError('Please enter your name and email address so our advisory desk can respond.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    const code = `EST-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(code);
  };

  const whatsappDirectUrl = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    `Hello Estora Concierge, I am interested in scheduling a ${format} for ${residence || 'your portfolio'}.`
  )}`;

  return (
    <section id="contact" className="scroll-mt-20 border-t border-[#EAE3D7] bg-white py-16 text-charcoal sm:py-24 lg:py-32">
      <div className="editorial-container">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Info Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: EASING.luxury }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <div className="editorial-eyebrow flex items-center gap-3">
                <span className="inline-block h-px w-8 bg-gold-dark" />
                <span>Private Viewing & Contact</span>
              </div>
              <h2 className="mt-4 font-serif text-4xl font-light leading-[1.08] text-charcoal sm:text-5xl">
                Schedule A Private Viewing.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[#57524A] sm:text-base">
                Requests are handled personally and confidentially by our Worli Sea Face private office. We arrange private site visits, speedboat transfers to Mandwa, and curated architectural tours.
              </p>

              <div className="mt-10 space-y-5 border-t border-[#EAE3D7] pt-8 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7A7368]">
                      Private Office
                    </div>
                    <div className="mt-1 text-charcoal">{BRAND.officeAddress}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7A7368]">
                      Advisory Line
                    </div>
                    <a
                      href={`tel:${BRAND.contactPhone.replace(/\s+/g, '')}`}
                      className="mt-1 inline-flex min-h-[36px] items-center text-charcoal transition hover:text-gold-dark"
                    >
                      {BRAND.contactPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                  <div className="min-w-0">
                    <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7A7368]">
                      Direct Email
                    </div>
                    <a
                      href={`mailto:${BRAND.contactEmail}`}
                      className="mt-1 inline-flex min-h-[36px] items-center break-all text-charcoal transition hover:text-gold-dark"
                    >
                      {BRAND.contactEmail}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 border border-[#DFD7C8] bg-ivory-light p-6">
              <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                Direct Concierge Desk
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#57524A]">
                Prefer instant messaging? Speak with an Estora Partner on WhatsApp for floorplans and appointment slots.
              </p>
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-charcoal bg-white px-4 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-charcoal transition hover:bg-charcoal hover:text-white sm:w-auto"
              >
                <MessageCircle className="h-4 w-4 text-gold-dark" />
                Open WhatsApp Desk
              </a>
            </div>
          </motion.div>

          {/* Right Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASING.luxury }}
            className="border border-[#DFD7C8] bg-ivory-light p-5 sm:p-10 lg:col-span-7"
          >
            {submittedRef ? (
              <div className="flex h-full flex-col items-start justify-center py-8">
                <CheckCircle2 className="h-10 w-10 text-gold-dark" />
                <div className="mt-5 editorial-eyebrow">Visit Request Registered</div>
                <h3 className="mt-2 font-serif text-3xl font-light text-charcoal sm:text-4xl">
                  Thank you, {name}.
                </h3>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#423E38]">
                  Your request for <span className="font-medium text-charcoal">{residence}</span> ({format}) has been recorded locally with reference{' '}
                  <span className="font-mono font-semibold text-gold-dark">{submittedRef}</span>.
                </p>
                <p className="mt-2 text-xs text-[#6B645A]">
                  Frontend preview demonstration — no external personal data was submitted.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    setNotes('');
                  }}
                  className="mt-8 border border-charcoal px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-charcoal transition hover:bg-charcoal hover:text-white"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2DACB] pb-4">
                  <span className="editorial-eyebrow">Confidential Inquiry</span>
                  <span className="text-[11px] text-[#6B645A]">24h Private Response</span>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="border border-red-300 bg-red-50 px-4 py-3 text-xs text-red-800"
                  >
                    {error}
                  </div>
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="concierge-name"
                      className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#57524A]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="concierge-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav Mehta"
                      className="mt-2 min-h-[46px] w-full min-w-0 border border-[#D8CFC0] bg-white px-4 py-3 text-sm text-charcoal placeholder:text-[#A39A8E] focus:border-gold-dark focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="concierge-email"
                      className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#57524A]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="concierge-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="mt-2 min-h-[46px] w-full min-w-0 border border-[#D8CFC0] bg-white px-4 py-3 text-sm text-charcoal placeholder:text-[#A39A8E] focus:border-gold-dark focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="concierge-phone"
                      className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#57524A]"
                    >
                      Telephone / WhatsApp
                    </label>
                    <input
                      id="concierge-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98200 00000"
                      className="mt-2 min-h-[46px] w-full min-w-0 border border-[#D8CFC0] bg-white px-4 py-3 text-sm text-charcoal placeholder:text-[#A39A8E] focus:border-gold-dark focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="concierge-date"
                      className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#57524A]"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="concierge-date"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="mt-2 min-h-[46px] w-full min-w-0 appearance-none border border-[#D8CFC0] bg-white px-4 py-3 text-sm text-charcoal focus:border-gold-dark focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="concierge-residence"
                    className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#57524A]"
                  >
                    Property Of Interest
                  </label>
                  <input
                    id="concierge-residence"
                    type="text"
                    value={residence}
                    onChange={(e) => setResidence(e.target.value)}
                    list="estora-residence-options"
                    className="mt-2 min-h-[46px] w-full min-w-0 border border-[#D8CFC0] bg-white px-4 py-3 text-sm text-charcoal focus:border-gold-dark focus:outline-none"
                  />
                  <datalist id="estora-residence-options">
                    {ESTATES.map((estate) => (
                      <option key={estate.id} value={estate.name} />
                    ))}
                  </datalist>
                </div>

                <div>
                  <div className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#57524A]">
                    Viewing Preference
                  </div>
                  <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
                    {(
                      [
                        'Private On-Site Viewing',
                        'Private Video Tour',
                        'Chauffeur / Jetty Arrival',
                      ] as ViewingFormat[]
                    ).map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setFormat(option)}
                        className={cn(
                          'min-h-[46px] border px-3 py-2.5 text-left text-xs transition',
                          format === option
                            ? 'border-charcoal bg-charcoal font-medium text-white'
                            : 'border-[#D8CFC0] bg-white text-charcoal/80 hover:border-gold-dark'
                        )}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="concierge-notes"
                    className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#57524A]"
                  >
                    Preferences Or Questions
                  </label>
                  <textarea
                    id="concierge-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share preferred visiting hours, guest count, or property requirements..."
                    className="mt-2 w-full resize-none border border-[#D8CFC0] bg-white px-4 py-3 text-sm text-charcoal placeholder:text-[#A39A8E] focus:border-gold-dark focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-charcoal px-7 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-white transition hover:bg-gold hover:text-charcoal sm:w-auto"
                >
                  <Send className="h-3.5 w-3.5" />
                  Schedule a Visit
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
