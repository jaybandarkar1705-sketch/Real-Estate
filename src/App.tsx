import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ConciergeSection } from './components/ConciergeSection';
import { DestinationsSection } from './components/DestinationsSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { CurrencyMode, Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { PropertyModal } from './components/PropertyModal';
import { ServicesSection } from './components/ServicesSection';
import { ShortlistDrawer } from './components/ShortlistDrawer';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { ESTATES, Estate, EstateCategory } from './data/estates';

export default function App() {
  const [currency, setCurrency] = useState<CurrencyMode>('INR');
  const [shortlistIds, setShortlistIds] = useState<string[]>(['estora-01']);
  const [shortlistOpen, setShortlistOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<EstateCategory>('All');
  const [selectedEstate, setSelectedEstate] = useState<Estate | null>(null);
  const [preselectedResidence, setPreselectedResidence] = useState<string>(ESTATES[0].name);

  const toggleCurrency = () => {
    setCurrency((prev) => (prev === 'INR' ? 'USD' : 'INR'));
  };

  const toggleShortlist = (estateId: string) => {
    setShortlistIds((prev) =>
      prev.includes(estateId) ? prev.filter((id) => id !== estateId) : [...prev, estateId]
    );
  };

  const scrollToElement = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScheduleVisit = (residenceLabel?: string) => {
    if (residenceLabel) {
      setPreselectedResidence(residenceLabel);
    }
    setSelectedEstate(null);
    scrollToElement('#contact');
  };

  const handleFilterFromDestination = (category: EstateCategory) => {
    setActiveCategory(category);
    scrollToElement('#portfolio');
  };

  return (
    <div className="min-h-screen bg-ivory-light text-charcoal">
      <Navbar
        currency={currency}
        onToggleCurrency={toggleCurrency}
        shortlistCount={shortlistIds.length}
        onOpenShortlist={() => setShortlistOpen(true)}
        onScheduleVisit={() => handleScheduleVisit()}
      />

      <main>
        <HeroSection
          onExploreProperties={() => scrollToElement('#portfolio')}
          onScheduleVisit={() => handleScheduleVisit()}
        />

        <PortfolioSection
          currency={currency}
          shortlistIds={shortlistIds}
          onToggleShortlist={toggleShortlist}
          onSelectEstate={setSelectedEstate}
          activeCategory={activeCategory}
          onChangeCategory={setActiveCategory}
        />

        <AboutSection />

        <WhyChooseUsSection />

        <DestinationsSection onFilterPortfolio={handleFilterFromDestination} />

        <ServicesSection />

        <TestimonialsSection />

        <ConciergeSection preselectedResidence={preselectedResidence} />
      </main>

      <Footer />

      <PropertyModal
        estate={selectedEstate}
        currency={currency}
        isSaved={selectedEstate ? shortlistIds.includes(selectedEstate.id) : false}
        onToggleShortlist={toggleShortlist}
        onClose={() => setSelectedEstate(null)}
        onScheduleVisit={(name) => handleScheduleVisit(name)}
      />

      <ShortlistDrawer
        open={shortlistOpen}
        shortlistIds={shortlistIds}
        currency={currency}
        onClose={() => setShortlistOpen(false)}
        onRemove={toggleShortlist}
        onInspectEstate={setSelectedEstate}
        onRequestShortlistDossier={(names) => handleScheduleVisit(names.join(', '))}
      />
    </div>
  );
}
