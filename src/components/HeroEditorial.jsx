import React from 'react';
import { motion } from 'framer-motion';

export default function HeroEditorial() {
  const textVariants = {
    hidden: { y: '100%', opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  return (
    <section className="relative min-h-screen pt-28 pb-16 px-6 md:px-12 flex flex-col md:flex-row items-center justify-center overflow-hidden">
      
      {/* Background Shapes */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
        className="absolute -top-[20%] -right-[10%] w-[80vw] h-[80vw] md:w-[50vw] md:h-[50vw] bg-seafoam/20 rounded-full blur-3xl -z-10"
      />
      <motion.div 
        animate={{ rotate: -360 }}
        transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
        className="absolute -bottom-[20%] -left-[10%] w-[60vw] h-[60vw] md:w-[40vw] md:h-[40vw] bg-coral/10 rounded-full blur-3xl -z-10"
      />

      <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 z-10">
        
        {/* Left: Typography */}
        <div className="flex-1 w-full mt-12 md:mt-0">
          <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="flex flex-col">
            <div className="overflow-hidden">
              <motion.h1 variants={textVariants} className="text-7xl md:text-[8rem] lg:text-[10rem] font-display font-black leading-[0.85] text-ocean-blue tracking-tighter">
                BAKE.
              </motion.h1>
            </div>
            <div className="overflow-hidden">
              <motion.h1 variants={textVariants} className="text-7xl md:text-[8rem] lg:text-[10rem] font-display font-black leading-[0.85] text-ocean-blue tracking-tighter">
                BITE.
              </motion.h1>
            </div>
            <div className="overflow-hidden">
              <motion.h1 variants={textVariants} className="text-7xl md:text-[8rem] lg:text-[10rem] font-display font-black leading-[0.85] text-coral tracking-tighter">
                REPEAT.
              </motion.h1>
            </div>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="mt-8 text-xl md:text-2xl text-dark-ocean/80 max-w-md font-medium"
            >
              Freshly baked happiness inspired by island vibes.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <button className="bg-ocean-blue text-white px-8 py-4 rounded-full font-bold hover:bg-coral transition-colors text-lg">
                Explore Menu
              </button>
              <button className="bg-transparent border-2 border-ocean-blue text-ocean-blue px-8 py-4 rounded-full font-bold hover:bg-ocean-blue hover:text-white transition-colors text-lg">
                Order Now
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Right: Image & Floating Elements */}
        <div className="flex-1 w-full relative flex justify-center mt-12 md:mt-0">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-lg aspect-[4/5]"
          >
            <div className="w-full h-full blob-mask overflow-hidden shadow-2xl relative">
              <img 
                src="https://images.unsplash.com/photo-1550617931-e17a7b70dce2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Artisan Pastry" 
                className="w-full h-full object-cover scale-110 hover:scale-100 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-ocean-blue/10 mix-blend-multiply"></div>
            </div>

            {/* Floating Elements */}
            <motion.div 
              animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -left-10 w-24 h-24 bg-white rounded-full shadow-xl p-2 flex items-center justify-center rotate-12"
            >
              <img src="https://images.unsplash.com/photo-1499636136210-6f4ee915583e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Cookie" className="w-full h-full object-cover rounded-full" />
            </motion.div>

            <motion.div 
              animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute top-1/2 -right-12 w-28 h-28 bg-white rounded-2xl shadow-xl p-2 flex items-center justify-center -rotate-6"
            >
              <img src="/images/butter_croissant.jpg" alt="Croissant" className="w-full h-full object-cover rounded-xl" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
