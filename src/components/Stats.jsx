import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const stats = [
  { id: 1, value: 2000, label: 'Happy Clients', suffix: '+' },
  { id: 2, value: 5, label: 'Years Experience', suffix: '+' },
  { id: 3, value: 12, label: 'Expert Stylists', suffix: '' },
  { id: 4, value: 15, label: 'Awards Won', suffix: '' },
];

const Stats = () => {
  const sectionRef = useRef(null);
  const refs = useRef([]);

  useEffect(() => {
    stats.forEach((stat, index) => {
      const element = refs.current[index];
      gsap.fromTo(
        element,
        { innerText: 0 },
        {
          innerText: stat.value,
          duration: 2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
          snap: { innerText: 1 }, // Snap to whole numbers
          ease: 'power1.out',
          onUpdate: function () {
            element.innerText = Math.ceil(this.targets()[0].innerText) + stat.suffix;
          },
        }
      );
    });
    
    gsap.fromTo(sectionRef.current, 
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%'
        }}
    );

  }, []);



  return (
    <section ref={sectionRef} className="py-16 bg-luxury-black border-y border-luxury-dark">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={stat.id} className="p-4">
              <div
                ref={(el) => (refs.current[index] = el)}
                className="text-4xl md:text-5xl font-serif text-luxury-gold font-bold mb-2"
              >
                0
              </div>
              <p className="text-sm md:text-base text-gray-400 uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
