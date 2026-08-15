import React from 'react';
import { motion } from 'framer-motion';

export default function FinalCTA() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-ocean-blue">
      
      <div className="absolute inset-0 z-0 opacity-40 mix-blend-overlay">
        <img 
          src="/images/bakery_bread.jpg" 
          alt="Bakery spread" 
          className="w-full h-full object-cover"
        />
      </div>

      <motion.div 
        animate={{ y: [0, -20, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-10 left-10 w-64 h-64 bg-seafoam rounded-full blur-[100px] z-10 opacity-60"
      />
      <motion.div 
        animate={{ y: [0, 30, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-10 right-10 w-80 h-80 bg-coral rounded-full blur-[100px] z-10 opacity-40"
      />

      <div className="relative z-20 text-center px-6 max-w-4xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-8xl font-display font-black text-warm-white mb-12 tracking-tighter"
        >
          READY FOR <br/>
          <span className="text-seafoam">SOMETHING SWEET?</span>
        </motion.h2>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col sm:flex-row justify-center gap-4"
        >
          <button className="bg-coral text-white px-10 py-5 rounded-full font-bold text-xl hover:bg-white hover:text-ocean-blue transition-colors shadow-2xl">
            ORDER NOW
          </button>
          <button className="bg-transparent border-2 border-white text-white px-10 py-5 rounded-full font-bold text-xl hover:bg-white hover:text-ocean-blue transition-colors">
            GET DIRECTIONS
          </button>
        </motion.div>
      </div>
    </section>
  );
}
