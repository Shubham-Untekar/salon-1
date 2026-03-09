import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import BookingCTA from './components/BookingCTA';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

function App() {
  return (
    <div className="bg-luxury-black min-h-screen text-luxury-cream selection:bg-luxury-gold selection:text-luxury-black">
      <Navbar />
      <Hero />
      
      {/* Placeholder for other sections */}
      <main>
        <Services />
        <Stats />
        <Testimonials />
        <BookingCTA />
        <BookingForm />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
