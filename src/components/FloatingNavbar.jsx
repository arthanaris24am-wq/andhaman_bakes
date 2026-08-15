import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FloatingNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = ['Menu', 'Our Story', 'Cakes', 'Gallery', 'Contact'];

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-4 left-0 right-0 z-50 mx-auto w-[90%] max-w-6xl rounded-full transition-all duration-300 ${
          scrolled ? 'glass py-3 px-6' : 'bg-transparent py-4 px-6'
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="text-2xl font-display font-black text-ocean-blue tracking-tighter">
            ANDAMAN BAKES
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <a key={link} href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-sm font-medium text-dark-ocean hover:text-coral transition-colors">
                {link}
              </a>
            ))}
            <button className="bg-ocean-blue text-white px-6 py-2 rounded-full font-medium hover:bg-coral transition-colors">
              Order Now
            </button>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-ocean-blue" onClick={() => setMobileOpen(true)}>
            <Menu size={24} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[100] bg-warm-white flex flex-col p-8"
          >
            <div className="flex justify-end">
              <button onClick={() => setMobileOpen(false)} className="text-ocean-blue p-2">
                <X size={32} />
              </button>
            </div>
            <div className="flex flex-col items-center justify-center flex-1 space-y-8">
              {links.map((link) => (
                <a 
                  key={link} 
                  href={`#${link.toLowerCase().replace(' ', '-')}`} 
                  onClick={() => setMobileOpen(false)}
                  className="text-4xl font-display font-bold text-ocean-blue"
                >
                  {link}
                </a>
              ))}
              <button className="bg-coral text-white px-8 py-4 rounded-full font-bold text-xl mt-8">
                Order Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
