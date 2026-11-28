import { useEffect, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { ExamplePageView } from './components/ExamplePageView';
import { Footer } from './components/Footer';
import { GalleryDetailModal } from './components/GalleryDetailModal';
import { HeroSection } from './components/HeroSection';
import { LawsModal } from './components/LawsModal';
import { Navbar } from './components/Navbar';
import { PricingSection } from './components/PricingSection';
import { QualityShowcaseSection } from './components/QualityShowcaseSection';
import { ServicesGallery } from './components/ServicesGallery';
import {
  SERVICE_CATEGORIES,
  type GalleryItem,
  type ServiceCategoryId,
} from './data/catalog';
import {
  buildExampleRouteHash,
  findPackageById,
  parseExamplePackageId,
} from './utils/booking';

const CUSTOM_URLS_STORAGE_KEY = 'codenest_custom_demo_urls';

export default function App() {
  const [selectedPackageId, setSelectedPackageId] =
    useState<string>('web-multipage');
  const [activePricingCategory, setActivePricingCategory] = useState<
    ServiceCategoryId | 'all'
  >('all');
  const [inspectedGalleryItem, setInspectedGalleryItem] =
    useState<GalleryItem | null>(null);
  const [lawsOpen, setLawsOpen] = useState(false);
  const [examplePagePackageId, setExamplePagePackageId] = useState<string | null>(
    () =>
      typeof window !== 'undefined'
        ? parseExamplePackageId(window.location.hash)
        : null,
  );
  const [customUrls, setCustomUrls] = useState<Record<string, string>>(() => {
    if (typeof window === 'undefined') return {};
    try {
      const saved = window.localStorage.getItem(CUSTOM_URLS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, string>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    const handleHashChange = () => {
      const parsed = parseExamplePackageId(window.location.hash);
      setExamplePagePackageId(parsed);
      if (parsed) {
        setSelectedPackageId(parsed);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const selectedPackage = findPackageById(SERVICE_CATEGORIES, selectedPackageId);

  const handleSaveCustomUrl = (packageId: string, url: string) => {
    setCustomUrls((prev) => {
      const next = { ...prev };
      if (url) {
        next[packageId] = url;
      } else {
        delete next[packageId];
      }
      try {
        window.localStorage.setItem(
          CUSTOM_URLS_STORAGE_KEY,
          JSON.stringify(next),
        );
      } catch {
        // Ignore storage write restriction
      }
      return next;
    });
  };

  const handleOpenExamplePage = (packageId: string) => {
    setSelectedPackageId(packageId);
    setExamplePagePackageId(packageId);
    if (typeof window !== 'undefined') {
      window.location.hash = buildExampleRouteHash(packageId);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleCloseExamplePage = () => {
    setExamplePagePackageId(null);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', '#quality');
      setTimeout(() => {
        document.getElementById('quality')?.scrollIntoView({ behavior: 'smooth' });
      }, 40);
    }
  };

  const handleJumpToCategory = (categoryId: ServiceCategoryId) => {
    setActivePricingCategory(categoryId);
    const category = SERVICE_CATEGORIES.find((c) => c.id === categoryId);
    if (category && category.packages[0]) {
      setSelectedPackageId(category.packages[0].id);
    }
    const pricingEl = document.getElementById('pricing');
    pricingEl?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectPackageAndScroll = (packageId: string) => {
    setSelectedPackageId(packageId);
    setExamplePagePackageId(null);
    if (typeof window !== 'undefined' && window.location.hash.startsWith('#/example/')) {
      window.history.replaceState(null, '', '#contact');
    }
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }, 40);
  };

  if (examplePagePackageId) {
    const activePkg =
      findPackageById(SERVICE_CATEGORIES, examplePagePackageId) ??
      SERVICE_CATEGORIES[0].packages[0];
    const activeCat =
      SERVICE_CATEGORIES.find((c) => c.id === activePkg.categoryId) ??
      SERVICE_CATEGORIES[0];

    return (
      <ExamplePageView
        selectedPackage={activePkg}
        category={activeCat}
        customExternalUrl={customUrls[activePkg.id] || activePkg.liveExampleUrl}
        onBack={handleCloseExamplePage}
        onSwitchPackage={handleOpenExamplePage}
        onSelectForInquiry={handleSelectPackageAndScroll}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#112119] text-[#F5EFE6]">
      <Navbar />

      <main>
        <HeroSection
          selectedPackageName={selectedPackage?.name}
          selectedPackagePrice={selectedPackage?.priceDisplay}
          onJumpToCategory={handleJumpToCategory}
        />

        <ServicesGallery
          onInspectItem={(item) => setInspectedGalleryItem(item)}
          onSelectPackage={handleSelectPackageAndScroll}
        />

        <PricingSection
          activeCategory={activePricingCategory}
          onChangeCategory={setActivePricingCategory}
          selectedPackageId={selectedPackageId}
          onSelectPackage={(pkgId) => setSelectedPackageId(pkgId)}
          onOpenExamplePage={handleOpenExamplePage}
          onOpenLaws={() => setLawsOpen(true)}
        />

        <QualityShowcaseSection
          selectedPackageId={selectedPackageId}
          onSelectPackage={(pkgId) => setSelectedPackageId(pkgId)}
          onOpenExamplePage={handleOpenExamplePage}
          customUrls={customUrls}
          onSaveCustomUrl={handleSaveCustomUrl}
        />

        <ContactSection
          selectedPackageId={selectedPackageId}
          onSelectPackage={(pkgId) => setSelectedPackageId(pkgId)}
        />
      </main>

      <Footer onOpenLaws={() => setLawsOpen(true)} />

      <GalleryDetailModal
        item={inspectedGalleryItem}
        onClose={() => setInspectedGalleryItem(null)}
        onSelectAndScroll={handleSelectPackageAndScroll}
        onOpenExamplePage={handleOpenExamplePage}
      />

      <LawsModal open={lawsOpen} onClose={() => setLawsOpen(false)} />
    </div>
  );
}
