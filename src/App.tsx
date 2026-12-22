import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { LocaleProvider } from '@/context/LocaleContext';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';
import { HomePage } from '@/pages/HomePage';

const LazyProductDetailPage = lazy(() => import('@/pages/ProductDetailPage'));

const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname, hash]);

  return null;
};

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <LocaleProvider>
        <BrowserRouter>
          <ScrollManager />
          <div className="min-h-screen flex flex-col bg-ivory text-espresso">
            <Header />
            <main className="flex-1">
              <Suspense
                fallback={
                  <div className="min-h-[60vh] flex items-center justify-center text-xs uppercase tracking-[0.2em] text-espresso-soft">
                    IZURAN...
                  </div>
                }
              >
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/jacket/:slug" element={<LazyProductDetailPage />} />
                  <Route path="/product/:slug" element={<LazyProductDetailPage />} />
                  <Route path="*" element={<HomePage />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
            <FloatingWhatsApp />
          </div>
        </BrowserRouter>
      </LocaleProvider>
    </MotionConfig>
  );
};

export default App;
