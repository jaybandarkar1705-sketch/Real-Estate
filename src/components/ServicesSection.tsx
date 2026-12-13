import { Building2, FileCheck2, Handshake, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { EASING } from '../styles/tokens';

const SERVICES = [
  {
    step: '01',
    icon: Handshake,
    title: 'Private Acquisition Advisory',
    description:
      'Bespoke property sourcing across on-market and discreet off-market mandates tailored to your family, lifestyle, and privacy goals.',
  },
  {
    step: '02',
    icon: Building2,
    title: 'Curated Site & Virtual Previews',
    description:
      'Arranged chauffeur, speedboat, and private aviation viewings scheduled around optimal golden-hour lighting and privacy.',
  },
  {
    step: '03',
    icon: FileCheck2,
    title: 'Valuation, Legal & Title Diligence',
    description:
      'Rigorous structural assessments, municipal compliance audits, and seamless coordination with tax and conveyancing counsel.',
  },
  {
    step: '04',
    icon: Sparkles,
    title: 'Post-Acquisition Stewardship',
    description:
      'Introductions to leading architects, landscape designers, and turnkey estate management teams after keys are handed over.',
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-20 border-t border-[#EAE3D7] bg-white py-16 text-charcoal sm:py-24 lg:py-32">
      <div className="editorial-container">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="editorial-eyebrow flex items-center gap-3">
              <span className="inline-block h-px w-8 bg-gold-dark" />
              <span>Our Services</span>
            </div>
            <h2 className="mt-4 font-serif text-4xl font-light leading-[1.08] text-charcoal sm:text-5xl">
              End-To-End Representation With Quiet Discretion.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#57524A]">
            Every mandate is led personally by a senior partner from initial discovery through closing and estate onboarding.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: EASING.luxury }}
                className="flex flex-col justify-between border border-[#E6DFD3] bg-ivory-light/50 p-7 transition hover:border-gold-dark/55 hover:bg-ivory-light"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-medium tracking-[0.22em] text-gold-dark">
                      {service.step}
                    </span>
                    <Icon className="h-4 w-4 text-gold-dark" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-normal text-charcoal">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#57524A]">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
