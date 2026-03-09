import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const testimonials = [
  {
    id: 1,
    name: 'Sophia Martinez',
    review: 'The best salon experience I have ever had. The attention to detail is unmatched.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'James Carter',
    review: 'Professional, luxurious, and relaxing. My new go-to place for grooming.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1887&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'Emily Chen',
    review: 'They transformed my look completely! I feel so confident now. Highly recommended.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop',
  },
];

const Testimonials = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    gsap.fromTo(
      cardsRef.current,
      { x: 100, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.3,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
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
    <section ref={sectionRef} className="py-20 bg-luxury-dark text-white overflow-hidden">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-serif text-center mb-16">
          Client <span className="text-luxury-gold italic">Love</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.id}
              ref={addToRefs}
              className="bg-luxury-black p-8 rounded-lg border border-gray-800 hover:border-luxury-gold transition-colors duration-300"
            >
              <div className="flex items-center mb-6">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover mr-4 border border-luxury-gold"
                />
                <div>
                  <h4 className="font-serif text-lg">{t.name}</h4>
                  <div className="flex text-luxury-gold text-xs">
                    {'★'.repeat(5)}
                  </div>
                </div>
              </div>
              <p className="text-gray-400 italic">"{t.review}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
