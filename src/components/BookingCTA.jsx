import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const BookingCTA = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      textRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
      }
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 flex items-center justify-center bg-fixed bg-center bg-cover"
      style={{
        backgroundImage: 'url("https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?q=80&w=2070&auto=format&fit=crop")',
      }}
    >
      <div className="absolute inset-0 bg-black/70"></div>
      
      <div ref={textRef} className="relative z-10 text-center px-6">
        <h2 className="text-4xl md:text-6xl font-serif text-white mb-6 leading-tight">
          Ready for your <br />
          <span className="text-luxury-gold italic">New Look?</span>
        </h2>
        <button className="bg-luxury-gold text-luxury-black px-10 py-4 rounded-full text-lg font-bold hover:bg-white transition-all duration-300 transform hover:scale-105 shadow-[0_0_20px_rgba(198,167,105,0.4)]">
          BOOK NOW
        </button>
      </div>
    </section>
  );
};

export default BookingCTA;
