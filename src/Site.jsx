import { useEffect } from 'react';
import { useHashRoute } from './hooks/useHashRoute.js';
import { CATEGORY_BY_ID } from './data/categories.js';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Banner from './components/Banner.jsx';
import PillarsSection from './components/PillarsSection.jsx';
import DayNightCompareSection from './components/DayNightCompareSection.jsx';
import VisionSection from './components/VisionSection.jsx';
import LightingCategoriesSection from './components/LightingCategoriesSection.jsx';
import AboutSection from './components/AboutSection.jsx';
import RoomSection from './components/RoomSection.jsx';
import ProductSection from './components/ProductSection.jsx';
import ProductPage from './components/ProductPage.jsx';
import BrandsSection from './components/BrandsSection.jsx';
import ProjectsSection from './components/ProjectsSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import ClientsSection from './components/ClientsSection.jsx';
import TestimonialsSection from './components/TestimonialsSection.jsx';
import ConsultationCTA from './components/ConsultationCTA.jsx';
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

  useEffect(() => {
    const targets = document.querySelectorAll(
      'main > section:not(.hero-banner), .pillar-card, .cat-card, .project-card, .brand-card, .vision-card, .testimonial-card'
    );
    if (!targets.length) return;
    if (typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-revealed'));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    targets.forEach((el) => {
      el.classList.add('reveal-slide');
      obs.observe(el);
    });
    return () => obs.disconnect();
  }, [route]);

  const renderPage = () => {
    if (route.startsWith('/product/')) {
      const id = decodeURIComponent(route.slice('/product/'.length));
      return <ProductPage productId={id} />;
    }

    const catKey = route.replace(/^\//, '');
    if (CATEGORY_BY_ID[catKey]) {
      const cat = CATEGORY_BY_ID[catKey];
      return (
        <ProductSection
          initialTab={cat.id}
          pageTitle={cat.title}
          pageEyebrow={cat.eyebrow}
        />
      );
    }

    if (route === '/profiles') {
      return (
        <ProductSection
          initialTab="linear"
          pageTitle={CATEGORY_BY_ID.linear.title}
          pageEyebrow={CATEGORY_BY_ID.linear.eyebrow}
        />
      );
    }

    if (route === '/products') {
      return (
        <ProductSection
          initialTab="all"
          pageTitle="All Products"
          pageEyebrow="Decorative · Architectural · Commercial"
        />
      );
    }

    if (route === '/showroom') return <RoomSection />;
    if (route === '/brands') return <BrandsSection />;
    if (route === '/projects') return <ProjectsSection />;
    if (route === '/contact') return <ContactSection />;

    if (route === '/about') {
      return (
        <>
          <AboutSection />
          <ClientsSection />
          <TestimonialsSection />
        </>
      );
    }

    if (route === '/insights') return <InsightsSection />;

    // Default Home Page ('/') — Narrative Flow: Luxury Hero -> Vision -> Pillars -> Day/Night -> Categories -> Interactive Simulator -> Projects -> Brands -> About -> Testimonials -> Consultation CTA
    return (
      <>
        <Banner />
        <VisionSection />
        <PillarsSection />
        <DayNightCompareSection />
        <LightingCategoriesSection />
        <RoomSection />
        <ProjectsSection />
        <BrandsSection />
        <AboutSection />
        <ClientsSection />
        <TestimonialsSection />
        <ConsultationCTA />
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
