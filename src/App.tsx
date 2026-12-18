import { useState, lazy, Suspense } from 'react';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';

const AboutSection = lazy(() =>
  import('./components/AboutSection').then((m) => ({ default: m.AboutSection }))
);
const SolutionsSection = lazy(() =>
  import('./components/SolutionsSection').then((m) => ({ default: m.SolutionsSection }))
);
const ProductsCatalog = lazy(() =>
  import('./components/ProductsCatalog').then((m) => ({ default: m.ProductsCatalog }))
);
const InteractiveAssembly = lazy(() =>
  import('./components/InteractiveAssembly').then((m) => ({ default: m.InteractiveAssembly }))
);
const VideoShowcase = lazy(() =>
  import('./components/VideoShowcase').then((m) => ({ default: m.VideoShowcase }))
);
const ProjectsAndRenovation = lazy(() =>
  import('./components/ProjectsAndRenovation').then((m) => ({ default: m.ProjectsAndRenovation }))
);
const TrustTestimonialsFaq = lazy(() =>
  import('./components/TrustTestimonialsFaq').then((m) => ({ default: m.TrustTestimonialsFaq }))
);
const QuoteAndContact = lazy(() =>
  import('./components/QuoteAndContact').then((m) => ({ default: m.QuoteAndContact }))
);
const Footer = lazy(() =>
  import('./components/Footer').then((m) => ({ default: m.Footer }))
);
const QuoteModal = lazy(() =>
  import('./components/QuoteModal').then((m) => ({ default: m.QuoteModal }))
);

export function App() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [hasOpenedQuote, setHasOpenedQuote] = useState(false);
  const [quoteProduct, setQuoteProduct] = useState<string | undefined>(undefined);
  const [selectedHeroColor, setSelectedHeroColor] = useState({
    name: 'Terracotta Orange',
    hex: '#D96B27',
  });

  const handleOpenQuote = (defaultProduct?: string) => {
    setQuoteProduct(defaultProduct);
    setHasOpenedQuote(true);
    setQuoteOpen(true);
  };

  return (
    <>
      <Preloader />
      <Navbar onOpenQuote={handleOpenQuote} />
      <main className="min-h-screen bg-[#FAF7F2] text-slate-900">
        <Hero
          onOpenQuote={handleOpenQuote}
          selectedHeroColor={selectedHeroColor}
          onSelectHeroColor={setSelectedHeroColor}
        />
        <Suspense fallback={<div className="min-h-[320px]" />}>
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
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
        {hasOpenedQuote && (
          <QuoteModal
            isOpen={quoteOpen}
            defaultProduct={quoteProduct}
            onClose={() => setQuoteOpen(false)}
          />
        )}
      </Suspense>
    </>
  );
}

export default App;
