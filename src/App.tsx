import React, { useState } from 'react';
import { PageView, BookingData } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustedBy } from './components/TrustedBy';
import { HowItWorks } from './components/HowItWorks';
import { WhyFlashCut } from './components/WhyFlashCut';
import { InstantDeliveryShowcase } from './components/InstantDeliveryShowcase';
import { PortfolioSection } from './components/PortfolioSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { PricingSection } from './components/PricingSection';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { ClientDashboard } from './components/ClientDashboard';
import { AdminPanel } from './components/AdminPanel';
import { EditingStudio } from './components/EditingStudio';
import { AboutPage } from './components/AboutPage';
import { BlogPage } from './components/BlogPage';
import { CareersPage } from './components/CareersPage';
import { PrivacyPage, TermsPage } from './components/LegalPages';

export function App() {
  const [currentView, setCurrentView] = useState<PageView>('home');
  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>();
  const [preselectedTier, setPreselectedTier] = useState<{ name: string; price: number } | undefined>();

  const openBooking = (serviceId?: string) => {
    setPreselectedService(serviceId);
    setPreselectedTier(undefined);
    setIsBookingOpen(true);
  };

  const openBookingWithPackage = (tierName: string, price: number) => {
    setPreselectedTier({ name: tierName, price });
    setIsBookingOpen(true);
  };

  const handleBookingConfirmed = (booking: BookingData) => {
    console.log('Booking Confirmed:', booking);
  };

  return (
    <div className="min-h-screen bg-[#08090d] text-white selection:bg-yellow-400 selection:text-black font-sans antialiased overflow-x-hidden">
      {/* Global Glass Navigation */}
      <Navbar
        currentView={currentView}
        setCurrentView={setCurrentView}
        openBooking={() => openBooking()}
      />

      {/* Main View Router */}
      <main>
        {currentView === 'home' && (
          <>
            <Hero openBooking={() => openBooking()} setCurrentView={setCurrentView} />
            <TrustedBy />
            <HowItWorks />
            <WhyFlashCut />
            <InstantDeliveryShowcase />
            <PortfolioSection />
            <TestimonialsSection />
            <PricingSection openBookingWithPackage={openBookingWithPackage} />
            <FAQSection />
            <ContactSection />
          </>
        )}

        {currentView === 'services' && (
          <div className="pt-20">
            <WhyFlashCut />
            <PortfolioSection />
            <FAQSection />
          </div>
        )}

        {currentView === 'portfolio' && (
          <div className="pt-20">
            <PortfolioSection />
            <InstantDeliveryShowcase />
          </div>
        )}

        {currentView === 'pricing' && (
          <div className="pt-20">
            <PricingSection openBookingWithPackage={openBookingWithPackage} />
            <FAQSection />
          </div>
        )}

        {currentView === 'dashboard' && <ClientDashboard />}

        {currentView === 'admin' && <AdminPanel />}

        {currentView === 'studio' && <EditingStudio />}

        {currentView === 'about' && <AboutPage />}

        {currentView === 'blog' && <BlogPage />}

        {currentView === 'careers' && <CareersPage />}

        {currentView === 'contact' && (
          <div className="pt-20">
            <ContactSection />
            <FAQSection />
          </div>
        )}

        {currentView === 'privacy' && <PrivacyPage />}

        {currentView === 'terms' && <TermsPage />}
      </main>

      {/* Global Footer */}
      <Footer setCurrentView={setCurrentView} openBooking={() => openBooking()} />

      {/* Interactive Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        preselectedServiceId={preselectedService}
        preselectedTier={preselectedTier}
        onBookingConfirmed={handleBookingConfirmed}
      />
    </div>
  );
}

export default App;
