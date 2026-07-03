import React from 'react';
import { HomePage } from './pages/home/HomePage';
import { AboutPage } from './pages/about/AboutPage';
import { DesktopLayout } from './layouts/desktop/DesktopLayout';
import { MobileLayout } from './layouts/mobile/MobileLayout';
import { useMediaQuery } from './utils/useMediaQuery';
import { FloatingButtonDemo } from './components/buttons/FloatingButtonDemo';

function App() {
  const isMobile = useMediaQuery('(max-width: 900px)');

  return (
    <>
      <div className="app-shell">
        {isMobile ? (
          <MobileLayout>
            <HomePage />
          </MobileLayout>
        ) : (
          <DesktopLayout>
            <HomePage />
          </DesktopLayout>
        )}
      </div>
      <FloatingButtonDemo />
    </>
  );
}

export default App;
