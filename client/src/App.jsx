import { useLayoutEffect } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './views/components/Navbar';
import Footer from './views/components/Footer';
import HomePage from './views/pages/HomePage';
import OurNaturePage from './views/pages/OurNaturePage';
import DessertsPage from './views/pages/DessertsPage';
import StoreLocationPage from './views/pages/StoreLocationPage';

gsap.registerPlugin(ScrollTrigger);

/**
 * Ensures every route transition starts cleanly at the top of the window
 * and recalculates GSAP ScrollTrigger positions for the newly mounted page.
 */
function RouteScrollReset() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    const frameId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(frameId);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <RouteScrollReset />
      <div className="flex min-h-screen flex-col bg-white text-brand-ink">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/our-nature" element={<OurNaturePage />} />
            <Route path="/desserts" element={<DessertsPage />} />
            <Route path="/store-location" element={<StoreLocationPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
