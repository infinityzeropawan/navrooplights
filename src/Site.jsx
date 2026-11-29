import { useEffect } from 'react';
import { useHashRoute } from './hooks/useHashRoute.js';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Banner from './components/Banner.jsx';
import VisionSection from './components/VisionSection.jsx';
import DayNightCompareSection from './components/DayNightCompareSection.jsx';
import LightingCategoriesSection from './components/LightingCategoriesSection.jsx';
import AboutSection from './components/AboutSection.jsx';
import RoomSection from './components/RoomSection.jsx';
import ProductSection from './components/ProductSection.jsx';
import ProductPage from './components/ProductPage.jsx';
import ClientsSection from './components/ClientsSection.jsx';
import TestimonialsSection from './components/TestimonialsSection.jsx';
import InsightsSection from './components/InsightsSection.jsx';
import ProductDetail from './components/ProductDetail.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import QuoteModal from './components/QuoteModal.jsx';
import MobileBar from './components/MobileBar.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';
import Toast from './components/Toast.jsx';

export default function Site() {
  const route = useHashRoute();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [route]);

  const renderPage = () => {
    if (route.startsWith('/product/')) {
      const id = decodeURIComponent(route.slice('/product/'.length));
      return <ProductPage productId={id} />;
    }
    if (route === '/indoor') {
      return <ProductSection initialTab="indoor" pageTitle="Indoor Collection" pageEyebrow="Downlights · Spotlights · Magnetic Track" />;
    }
    if (route === '/outdoor') {
      return <ProductSection initialTab="outdoor" pageTitle="Outdoor Collection" pageEyebrow="Facade · Wall · In-Ground · Bollards" />;
    }
    if (route === '/profiles') {
      return <ProductSection initialTab="profiles" pageTitle="Architectural Profiles" pageEyebrow="Suspended · Recessed · Surface · Rings" />;
    }
    if (route === '/products') {
      return <ProductSection initialTab="all" pageTitle="All Products" pageEyebrow="Complete Architectural Lighting Catalogue" />;
    }
    if (route === '/showroom') {
      return <RoomSection />;
    }
    if (route === '/about') {
      return (
        <>
          <AboutSection />
          <ClientsSection />
          <TestimonialsSection />
        </>
      );
    }
    if (route === '/insights') {
      return <InsightsSection />;
    }

    // Default Home Page ('/')
    return (
      <>
        <Banner />
        <DayNightCompareSection />
        <VisionSection />
        <LightingCategoriesSection />
        <RoomSection />
        <ClientsSection />
        <TestimonialsSection />
      </>
    );
  };

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header currentRoute={route} />
      <main id="main">{renderPage()}</main>
      <Footer />
      <ProductDetail />
      <CartDrawer />
      <QuoteModal />
      <MobileBar currentRoute={route} />
      <WhatsAppButton />
      <Toast />
    </>
  );
}
