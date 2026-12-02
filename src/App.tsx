import { useState } from 'react';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { OptometristSection } from './components/OptometristSection';
import { PracticeSection } from './components/PracticeSection';
import { ServicesSection } from './components/ServicesSection';
import type { ServiceCategory } from './data/practiceData';

export default function App() {
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>('all');
  const [selectedBookingService, setSelectedBookingService] = useState('');
  const [bookingFocusTrigger, setBookingFocusTrigger] = useState(0);

  function handleBookService(bookingOption: string) {
    setSelectedBookingService(bookingOption);
    setBookingFocusTrigger((count) => count + 1);
  }

  function handleJumpToServicesCategory(category: ServiceCategory) {
    setActiveFilter(category);
    const servicesEl = document.getElementById('services');
    if (servicesEl) {
      servicesEl.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header />

      <main className="flex-1">
        <HeroSection
          onSelectIridology={() => handleJumpToServicesCategory('holistic')}
        />
        <PracticeSection />
        <OptometristSection />
        <ServicesSection
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onBookService={handleBookService}
        />
        <BookingSection
          selectedService={selectedBookingService}
          onSelectedServiceChange={setSelectedBookingService}
          focusTrigger={bookingFocusTrigger}
        />
      </main>

      <Footer onSelectServiceCategory={setActiveFilter} />
    </div>
  );
}
