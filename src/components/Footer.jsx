import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-black text-white py-12 border-t border-gray-900">
      <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8 text-center md:text-left">
        <div>
          <h3 className="text-2xl font-serif text-luxury-gold mb-4">LUXE SALON</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            Elevating beauty with precision and passion. <br />
            Experience the art of luxury grooming.
          </p>
        </div>

        <div>
          <h4 className="text-lg font-serif mb-4 text-luxury-cream">Quick Links</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="#hero" className="hover:text-luxury-gold transition-colors">Home</a></li>
            <li><a href="#services" className="hover:text-luxury-gold transition-colors">Services</a></li>
            <li><a href="#about" className="hover:text-luxury-gold transition-colors">About</a></li>
            <li><a href="#contact" className="hover:text-luxury-gold transition-colors">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-serif mb-4 text-luxury-cream">Contact Us</h4>
          <p className="text-gray-400 text-sm mb-2">123 Luxury Lane, Beverly Hills, CA 90210</p>
          <p className="text-gray-400 text-sm mb-4">+1 (555) 123-4567</p>
          <div className="flex justify-center md:justify-start space-x-4">
            {/* Social Icons Placeholder */}
            {['Instagram', 'Facebook', 'Twitter'].map((social) => (
              <a key={social} href="#" className="text-luxury-gold hover:text-white transition-colors text-xs uppercase border border-luxury-gold px-2 py-1 rounded">
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="text-center text-gray-600 text-xs mt-12">
        &copy; {new Date().getFullYear()} Luxe Salon. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
