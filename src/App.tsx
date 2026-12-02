import React, { useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Capacitor } from '@capacitor/core';
import { StatusBar, Style } from '@capacitor/status-bar';
import { AppProvider } from './context/AppContext';
import { HomePage } from './pages/HomePage';
import { DirectionDeductionPage } from './pages/DirectionDeductionPage';
import { MyHomeMapPage } from './pages/MyHomeMapPage';
import { ExpressionQuizPage } from './pages/ExpressionQuizPage';
import { RealCompassPage } from './pages/RealCompassPage';

export interface ScrollToTopProps {
  readonly enabled?: boolean;
}

function ScrollToTop({ enabled = true }: ScrollToTopProps): null {
  const { pathname } = useLocation();
  useEffect(() => {
    if (enabled) {
      window.scrollTo(0, 0);
    }
  }, [enabled, pathname]);
  return null;
}

export interface AppProps {
  readonly className?: string;
}

export function App({ className = '' }: AppProps): React.ReactElement {
  useEffect(() => {
    if (Capacitor.isNativePlatform()) {
      StatusBar.setStyle({ style: Style.Light }).catch(() => {});
      StatusBar.setBackgroundColor({ color: '#F3FBF7' }).catch(() => {});
    }
  }, []);

  return (
    <div className={className}>
      <AppProvider>
        <HashRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/deduction" element={<DirectionDeductionPage />} />
            <Route path="/home-map" element={<MyHomeMapPage />} />
            <Route path="/quiz" element={<ExpressionQuizPage />} />
            <Route path="/compass" element={<RealCompassPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </HashRouter>
      </AppProvider>
    </div>
  );
}

export default App;
