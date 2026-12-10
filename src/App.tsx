import { useState } from 'react';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { SolutionsSection } from './components/SolutionsSection';
import { ProductsCatalog } from './components/ProductsCatalog';
import { InteractiveAssembly } from './components/InteractiveAssembly';
import { VideoShowcase } from './components/VideoShowcase';
import { ProjectsAndRenovation } from './components/ProjectsAndRenovation';
import { TrustTestimonialsFaq } from './components/TrustTestimonialsFaq';
import { QuoteAndContact } from './components/QuoteAndContact';
import { Footer } from './components/Footer';
import { QuoteModal } from './components/QuoteModal';

export function App() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteProduct, setQuoteProduct] = useState<string | undefined>(undefined);
  const [selectedHeroColor, setSelectedHeroColor] = useState({
    name: 'Terracotta Orange',
    hex: '#D96B27',
  });

  const handleOpenQuote = (defaultProduct?: string) => {
    setQuoteProduct(defaultProduct);
    setQuoteOpen(true);
  };

  return (
    <>
      <Preloader />
      <Navbar onOpenQuote={handleOpenQuote} />
      <main className="min-h-screen bg-[#070B12] text-slate-100">
        <Hero
          onOpenQuote={handleOpenQuote}
          selectedHeroColor={selectedHeroColor}
          onSelectHeroColor={setSelectedHeroColor}
        />
        <AboutSection />
        <SolutionsSection onOpenQuote={handleOpenQuote} />
        <ProductsCatalog onOpenQuote={handleOpenQuote} />
        <InteractiveAssembly
          selectedHeroColor={selectedHeroColor}
          onOpenQuote={handleOpenQuote}
        />
        <VideoShowcase onOpenQuote={handleOpenQuote} />
        <ProjectsAndRenovation />
        <TrustTestimonialsFaq />
        <QuoteAndContact />
      </main>
      <Footer />
      <QuoteModal
        isOpen={quoteOpen}
        defaultProduct={quoteProduct}
        onClose={() => setQuoteOpen(false)}
      />
    </>
  );
}

export default App;
