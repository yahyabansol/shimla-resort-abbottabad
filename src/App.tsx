import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Welcome } from './components/Welcome';
import { RoomsSection } from './components/RoomsSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { GallerySection } from './components/GallerySection';
import { BookingInquirySection } from './components/BookingInquirySection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { OwnerInquiriesDrawer } from './components/OwnerInquiriesDrawer';
import type { BookingInquiry } from './types';


export function App() {
  const [selectedRoom, setSelectedRoom] = useState<string | undefined>(undefined);
  const [inquiryDates, setInquiryDates] = useState<{
    checkIn?: string;
    checkOut?: string;
    guests?: number;
  }>({});
  const [isOwnerPortalOpen, setIsOwnerPortalOpen] = useState(false);

  // Smooth scroll and set room selection
  const handleSelectRoomForInquiry = (roomName: string) => {
    setSelectedRoom(roomName);
    const element = document.getElementById('inquiry');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Handle quick inquiry bar from Hero
  const handleQuickInquiry = (params: {
    checkIn: string;
    checkOut: string;
    guests: number;
    roomType: string;
  }) => {
    setSelectedRoom(params.roomType);
    setInquiryDates({
      checkIn: params.checkIn,
      checkOut: params.checkOut,
      guests: params.guests,
    });
    const element = document.getElementById('inquiry');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Scroll to Rooms section
  const handleExploreRooms = () => {
    const element = document.getElementById('rooms');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleInquirySubmitted = (inquiry: BookingInquiry) => {
    console.log('Inquiry submitted to resort system:', inquiry);
  };

  return (
    <div className="min-h-screen bg-[#F7F8F4] text-[#26342D] flex flex-col font-sans selection:bg-[#176342] selection:text-white">
      {/* Navigation Header */}
      <Header
        onOpenInquiry={() => {
          const element = document.getElementById('inquiry');
          if (element) element.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenOwnerPortal={() => setIsOwnerPortalOpen(true)}
      />

      <main className="flex-grow">
        {/* Hero Section */}
        <Hero
          onQuickInquiry={handleQuickInquiry}
          onExploreRooms={handleExploreRooms}
        />

        {/* Welcome Section */}
        <Welcome />

        {/* Rooms & Stays Showcase */}
        <RoomsSection onSelectRoomForInquiry={handleSelectRoomForInquiry} />

        {/* Facilities & Experiences Section */}
        <FacilitiesSection />

        {/* Photo Gallery & Lightbox */}
        <GallerySection />

        {/* Booking Inquiry Section */}
        <BookingInquirySection
          preselectedRoom={selectedRoom}
          initialCheckIn={inquiryDates.checkIn}
          initialCheckOut={inquiryDates.checkOut}
          initialGuests={inquiryDates.guests}
          onInquirySubmitted={handleInquirySubmitted}
        />

        {/* Location & Directions */}
        <LocationSection />
      </main>

      {/* Footer */}
      <Footer onOpenOwnerPortal={() => setIsOwnerPortalOpen(true)} />

      {/* Resort Staff & Inquiries Management Drawer */}
      <OwnerInquiriesDrawer
        isOpen={isOwnerPortalOpen}
        onClose={() => setIsOwnerPortalOpen(false)}
      />
    </div>
  );
}

export default App;
