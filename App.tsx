import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import EventTypes from './components/EventTypes';
import HowItWorks from './components/HowItWorks';
import Packages from './components/Packages';
import Inclusions from './components/Inclusions';
import PricingPolicy from './components/PricingPolicy';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      <Navbar />
      <Hero />
      <Features />
      <EventTypes />
      <HowItWorks />
      <Packages />
      <Inclusions />
      <PricingPolicy />
      <Testimonials />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default App;