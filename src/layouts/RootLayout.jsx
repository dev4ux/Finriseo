import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { ApplicationProvider } from '../context/ApplicationContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ErrorBoundary from '../components/ErrorBoundary';
import '../components/ErrorBoundary.css';

function RootLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <ApplicationProvider>
      <a href="#main-content" className="skip-nav">Skip to main content</a>
      <Navbar />
      <main id="main-content">
        <ErrorBoundary>
          <Outlet />
        </ErrorBoundary>
      </main>
      <Footer />
    </ApplicationProvider>
  );
}

export default RootLayout;
