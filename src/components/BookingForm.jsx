import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const BookingForm = () => {
  const formRef = useRef(null);
  const fieldsRef = useRef([]);

  useEffect(() => {
    gsap.fromTo(
      fieldsRef.current,
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        scrollTrigger: {
          trigger: formRef.current,
          start: 'top 80%',
        },
      }
    );
  }, []);

  const addToRefs = (el) => {
    if (el && !fieldsRef.current.includes(el)) {
      fieldsRef.current.push(el);
    }
  };

  return (
    <section id="contact" className="py-20 bg-luxury-black">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-serif text-white mb-4">Book Your Visit</h2>
          <p className="text-gray-400">We will confirm your appointment via phone/email.</p>
        </div>

        <form ref={formRef} className="grid md:grid-cols-2 gap-6 bg-luxury-dark p-8 md:p-12 rounded-2xl border border-gray-800 shadow-2xl">
          <div ref={addToRefs} className="flex flex-col">
            <label className="text-sm text-luxury-gold mb-2 uppercase tracking-wider">Name</label>
            <input type="text" className="bg-luxury-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-luxury-gold transition-colors" placeholder="John Doe" />
          </div>

          <div ref={addToRefs} className="flex flex-col">
            <label className="text-sm text-luxury-gold mb-2 uppercase tracking-wider">Phone</label>
            <input type="tel" className="bg-luxury-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-luxury-gold transition-colors" placeholder="+1 (555) 000-0000" />
          </div>

          <div ref={addToRefs} className="flex flex-col md:col-span-2">
            <label className="text-sm text-luxury-gold mb-2 uppercase tracking-wider">Service</label>
            <select className="bg-luxury-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-luxury-gold transition-colors appearance-none">
              <option>Select a Service</option>
              <option>Hair Styling</option>
              <option>Color Treatments</option>
              <option>Skin Care</option>
              <option>Bridal Makeup</option>
            </select>
          </div>

          <div ref={addToRefs} className="flex flex-col">
            <label className="text-sm text-luxury-gold mb-2 uppercase tracking-wider">Date</label>
            <input type="date" className="bg-luxury-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-luxury-gold transition-colors" />
          </div>

          <div ref={addToRefs} className="flex flex-col">
            <label className="text-sm text-luxury-gold mb-2 uppercase tracking-wider">Time</label>
            <input type="time" className="bg-luxury-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-luxury-gold transition-colors" />
          </div>

          <div ref={addToRefs} className="md:col-span-2 mt-6">
            <button type="submit" className="w-full bg-luxury-gold text-luxury-black font-bold py-4 rounded-lg hover:bg-white transition-colors duration-300 uppercase tracking-widest shadow-lg">
              Confirm Booking
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default BookingForm;
