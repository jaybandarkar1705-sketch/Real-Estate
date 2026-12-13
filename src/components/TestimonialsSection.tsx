import { Quote } from 'lucide-react';
import { motion } from 'framer-motion';
import { CLIENT_QUOTES } from '../data/content';
import { EASING } from '../styles/tokens';

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="scroll-mt-20 border-t border-[#EAE3D7] bg-ivory-light py-16 text-charcoal sm:py-24 lg:py-32"
    >
      <div className="editorial-container">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="editorial-eyebrow flex items-center gap-3">
              <span className="inline-block h-px w-8 bg-gold-dark" />
              <span>Client Voices</span>
            </div>
            <h2 className="mt-4 font-serif text-4xl font-light leading-[1.08] text-charcoal sm:text-5xl">
              Trusted By Families, Collectors & Architects.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#57524A]">
            Reflections from recent buyers and architectural partners represented by Estora Realty.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {CLIENT_QUOTES.map((item, idx) => (
            <motion.blockquote
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: EASING.luxury }}
              className="flex flex-col justify-between border border-[#E2DACB] bg-white p-8 shadow-[0_12px_36px_rgba(21,21,21,0.04)]"
            >
              <div>
                <Quote className="h-5 w-5 text-gold-dark/80" />
                <p className="mt-5 font-serif text-xl font-light leading-relaxed text-charcoal">
                  “{item.quote}”
                </p>
              </div>
              <footer className="mt-7 border-t border-[#EFEAE0] pt-4">
                <div className="text-sm font-semibold text-charcoal">{item.author}</div>
                <div className="mt-0.5 text-xs text-[#6B645A]">{item.role}</div>
                <div className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                  {item.residence}
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
