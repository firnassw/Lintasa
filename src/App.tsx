import { useRef, useState } from 'react';
import type { ZoomScreen } from './data/lintasa';
import { useMotionAnimations } from './hooks/useMotionAnimations';
import { OpeningCurtain } from './components/OpeningCurtain';
import { CustomCursor } from './components/CustomCursor';
import { SiteHeader } from './components/SiteHeader';
import { HeroSection } from './components/HeroSection';
import { QuestionCloudSection } from './components/QuestionCloudSection';
import { PinnedStorySection } from './components/PinnedStorySection';
import { PriceComparisonSection } from './components/PriceComparisonSection';
import { BookingStatusSection } from './components/BookingStatusSection';
import { FeatureCardsSection } from './components/FeatureCardsSection';
import { ScreenShowcaseSection } from './components/ScreenShowcaseSection';
import { FaqSection } from './components/FaqSection';
import { ClosingSection } from './components/ClosingSection';
import { LightboxDialog } from './components/LightboxDialog';
import { DownloadDialog } from './components/DownloadDialog';

export function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [zoomScreen, setZoomScreen] = useState<ZoomScreen | null>(null);
  const [downloadStore, setDownloadStore] = useState<string | null>(null);
  const lastZoomTriggerRef = useRef<HTMLElement | null>(null);
  const lastDownloadTriggerRef = useRef<HTMLElement | null>(null);

  useMotionAnimations(rootRef);

  const handleOpenZoom = (screen: ZoomScreen, trigger: HTMLElement) => {
    lastZoomTriggerRef.current = trigger;
    setZoomScreen(screen);
  };

  const handleCloseZoom = () => {
    setZoomScreen(null);
    queueMicrotask(() => {
      lastZoomTriggerRef.current?.focus();
      lastZoomTriggerRef.current = null;
    });
  };

  const handleOpenDownload = (store: string, trigger: HTMLElement) => {
    lastDownloadTriggerRef.current = trigger;
    setDownloadStore(store);
  };

  const handleCloseDownload = () => {
    setDownloadStore(null);
    queueMicrotask(() => {
      lastDownloadTriggerRef.current?.focus();
      lastDownloadTriggerRef.current = null;
    });
  };

  return (
    <div ref={rootRef}>
      <OpeningCurtain />
      <CustomCursor />

      <a className="skip-link" href="#main">
        Langsung ke konten
      </a>

      <SiteHeader />

      <main id="main">
        <HeroSection onZoom={handleOpenZoom} />
        <QuestionCloudSection />
        <PinnedStorySection onZoom={handleOpenZoom} />
        <PriceComparisonSection />
        <BookingStatusSection onZoom={handleOpenZoom} />
        <FeatureCardsSection />
        <ScreenShowcaseSection onZoom={handleOpenZoom} />
        <FaqSection />
        <ClosingSection onOpenDownload={handleOpenDownload} />
      </main>

      <LightboxDialog screen={zoomScreen} onClose={handleCloseZoom} />
      <DownloadDialog store={downloadStore} onClose={handleCloseDownload} />
    </div>
  );
}
