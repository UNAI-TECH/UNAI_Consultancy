import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import WhyChooseUs from './components/WhyChooseUs';
import IndustriesSection from './components/IndustriesSection';
import CaseStudiesSection from './components/CaseStudiesSection';
import TestimonialsSection from './components/TestimonialsSection';
import BlogSection from './components/BlogSection';
import CareersSection from './components/CareersSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingWidgets from './components/FloatingWidgets';
import ConsultationModal from './components/ConsultationModal';
import JobModal from './components/JobModal';
import SearchModal from './components/SearchModal';

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingSubject, setBookingSubject] = useState('');
  
  const [jobModalOpen, setJobModalOpen] = useState(false);
  const [jobTitle, setJobTitle] = useState('');

  const [searchModalOpen, setSearchModalOpen] = useState(false);

  const handleOpenBooking = (subject = 'Discovery Consultation') => {
    setBookingSubject(subject);
    setBookingModalOpen(true);
  };

  const handleOpenJobModal = (title = 'General Career Application') => {
    setJobTitle(title);
    setJobModalOpen(true);
  };

  return (
    <div style={{ backgroundColor: 'var(--bg-offwhite)', minHeight: '100vh' }}>
      
      {/* 1. Header & Navigation */}
      <Navbar 
        onOpenBooking={handleOpenBooking}
        onOpenSearch={() => setSearchModalOpen(true)}
      />

      {/* 2. Main Page Content */}
      <main>
        {/* Home & About Preview */}
        <Hero onOpenBooking={handleOpenBooking} />
        
        {/* Section 4: About Us */}
        <AboutSection onOpenBooking={handleOpenBooking} />
        
        {/* Section 5: Services (Full Detail - 10 Practices) */}
        <ServicesSection onOpenBooking={handleOpenBooking} />

        {/* Section 3.4, 3.5, 3.6: Why Choose Us, Stats & CTA Banner */}
        <WhyChooseUs onOpenBooking={handleOpenBooking} />

        {/* Section 6: Industries We Serve (8 Verticals) */}
        <IndustriesSection onOpenBooking={handleOpenBooking} />

        {/* Section 7: Case Studies & Portfolio */}
        <CaseStudiesSection onOpenBooking={handleOpenBooking} />

        {/* Section 8: Testimonials */}
        <TestimonialsSection />

        {/* Section 9: Blog & Insights */}
        <BlogSection onOpenBooking={handleOpenBooking} />

        {/* Section 10: Careers */}
        <CareersSection onApplyJob={handleOpenJobModal} />

        {/* Section 11: Contact Us */}
        <ContactSection />
      </main>

      {/* 3. Footer (Section 12) */}
      <Footer />

      {/* 4. Floating Widgets: WhatsApp + AI Assistant (Section 13.1 & 13.4) */}
      <FloatingWidgets onOpenBooking={handleOpenBooking} />

      {/* 5. Modals */}
      <ConsultationModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        initialSubject={bookingSubject}
      />

      <JobModal
        isOpen={jobModalOpen}
        onClose={() => setJobModalOpen(false)}
        roleTitle={jobTitle}
      />

      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
      />

    </div>
  );
}
