import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const Navbar = () => {
  const navRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const mobileLinkRefs = useRef([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.5 }
    );
  }, []);

  useEffect(() => {
    // Set initial state
    gsap.set(mobileMenuRef.current, { x: '100%', display: 'none' });
  }, []);

  useEffect(() => {
    if (isOpen) {
      gsap.to(mobileMenuRef.current, {
        x: '0%',
        duration: 0.5,
        ease: 'power3.out',
        display: 'flex'
      });
      gsap.fromTo(
        mobileLinkRefs.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, delay: 0.2 }
      );
    } else {
      gsap.to(mobileMenuRef.current, {
        x: '100%',
        duration: 0.5,
        ease: 'power3.in',
        display: 'none'
      });
    }
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  const addToMobileRefs = (el) => {
    if (el && !mobileLinkRefs.current.includes(el)) {
      mobileLinkRefs.current.push(el);
    }
  };

  return (
    <>
      <nav
        ref={navRef}
        className="fixed top-0 left-0 w-full z-50 bg-luxury-black/90 backdrop-blur-md border-b border-luxury-dark/50"
      >
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo */}
          <div className="text-2xl font-serif font-bold text-luxury-gold tracking-widest cursor-pointer relative z-50">
            LUXE SALON
          </div>

          {/* Desktop Links */}
          <ul className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-luxury-cream hover:text-luxury-gold transition-colors duration-300 tracking-wide"
                >
                  {link.name.toUpperCase()}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <button className="hidden md:block bg-luxury-gold text-luxury-black px-6 py-2 rounded-full text-sm font-semibold hover:bg-white transition-all duration-300 transform hover:scale-105 shadow-lg shadow-luxury-gold/20">
            Book Appointment
          </button>

          {/* Mobile Menu Icon (Burger) */}
          <div className="md:hidden text-luxury-cream cursor-pointer z-50 relative" onClick={toggleMenu}>
            {isOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile Fullscreen Menu */}
      <div
          ref={mobileMenuRef}
          className="fixed inset-0 bg-[#0A0A0A] z-40 flex flex-col justify-center items-center"
          style={{ display: 'none' }} 
      >
          <ul className="space-y-8 text-center pt-20">
              {navLinks.map((link) => (
                  <li key={link.name} ref={addToMobileRefs}>
                      <a
                          href={link.href}
                          className="text-3xl font-serif text-white hover:text-luxury-gold transition-colors duration-300"
                          onClick={toggleMenu}
                      >
                          {link.name}
                      </a>
                  </li>
              ))}
          </ul>
          <div ref={addToMobileRefs} className="mt-12">
              <button className="bg-luxury-gold text-luxury-black px-8 py-3 rounded-full text-lg font-bold">
                  Book Appointment
              </button>
          </div>
      </div>
    </>
  );
};

export default Navbar;
