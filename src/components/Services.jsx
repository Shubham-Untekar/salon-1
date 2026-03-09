import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const services = [
  {
    id: 1,
    name: 'Hair Styling',
    description: 'Expert cuts and styling tailored to your face shape and lifestyle.',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=2069&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'Color Treatments',
    description: 'Vibrant, long-lasting color using premium, hair-safe products.',
    image: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?q=80&w=1978&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'Skin Care',
    description: 'Rejuvenating facials and skin treatments for a radiant glow.',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 4,
    name: 'Bridal Makeup',
    description: 'Flawless, long-lasting makeup for your special day.',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=2071&auto=format&fit=crop',
  },
];

const Services = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    
    gsap.fromTo(
      cardsRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, []);

  const addToRefs = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  return (
    <section id="services" ref={sectionRef} className="py-20 bg-luxury-dark">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif text-white mb-4">Our Premium Services</h2>
          <div className="h-1 w-24 bg-luxury-gold mx-auto"></div>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Experience the pinnacle of beauty and relaxation with our curated menu of services.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              ref={addToRefs}
              className="group relative overflow-hidden rounded-lg cursor-pointer h-96"
            >
              {/* Background Image */}
              <img
                src={service.image}
                alt={service.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors duration-300"></div>
              
              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-xl font-serif text-white mb-2">{service.name}</h3>
                <p className="text-sm text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  {service.description}
                </p>
                <div className="mt-4 w-full h-[1px] bg-luxury-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
