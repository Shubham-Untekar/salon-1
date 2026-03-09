import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Hero = () => {
  const heroRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.fromTo(
      textRef.current.children,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.2, delay: 1 }
    )
      .fromTo(
        imageRef.current,
        { scale: 1.2, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.5 },
        '-=1'
      );
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center bg-luxury-black pt-20 overflow-hidden"
    >
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div ref={textRef} className="z-10">
          <p className="text-luxury-gold font-medium tracking-[0.2em] mb-4 text-sm uppercase">
            Start Your Transformation
          </p>
          <h1 className="text-5xl md:text-7xl font-serif text-white leading-tight mb-6">
            Luxury Salon <br />
            <span className="italic text-luxury-cream/80">Experience</span>
          </h1>
          <p className="text-gray-400 text-lg mb-8 max-w-md font-light">
            Discover a world of elegance and beauty. Our expert stylists are dedicated to crafting your perfect look.
          </p>
          <button className="bg-transparent border border-luxury-gold text-luxury-gold px-8 py-3 rounded-full text-sm font-semibold hover:bg-luxury-gold hover:text-luxury-black transition-all duration-300">
            View Services
          </button>
        </div>

        {/* Right Image */}
        <div className="relative h-[60vh] md:h-[80vh] w-full overflow-hidden rounded-2xl">
          <img
            ref={imageRef}
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1974&auto=format&fit=crop"
            alt="Luxury Salon Interior"
            className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
          />
          {/* Decorative Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/60 to-transparent"></div>
        </div>
      </div>
      
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-luxury-gold/5 blur-[120px] rounded-full pointer-events-none"></div>
    </section>
  );
};

export default Hero;
