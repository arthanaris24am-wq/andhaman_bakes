import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function SignatureCakes() {
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1.2]);
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section id="cakes" className="py-32 bg-ocean-blue relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 relative z-20">
        <h2 className="text-[12vw] leading-[0.8] font-display font-black text-warm-white tracking-tighter mix-blend-overlay opacity-40">
          CAKES THAT<br/>STEAL THE SHOW.
        </h2>
        <div className="absolute top-0 left-0 w-full h-full flex flex-col justify-center items-center pointer-events-none">
          <h2 className="text-[12vw] leading-[0.8] font-display font-black text-transparent tracking-tighter" style={{ WebkitTextStroke: '2px #F9F8F4' }}>
            CAKES THAT<br/>STEAL THE SHOW.
          </h2>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-12 relative z-30 flex flex-col md:flex-row items-center justify-between">
        <div className="w-full md:w-1/3 mb-12 md:mb-0">
          <p className="text-seafoam text-xl font-medium mb-8">
            From tropical mango tiered cakes to decadent deep chocolate truffles, our signature cakes are designed to be the centerpiece of your celebration.
          </p>
          <button className="bg-coral text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-ocean-blue transition-colors text-lg shadow-xl">
            Custom Cake Enquiry
          </button>
        </div>

        <div className="w-full md:w-1/2 relative">
          <motion.div style={{ y }} className="relative z-10 w-full aspect-square md:absolute md:-top-48 md:right-0 md:-mr-12 lg:-mr-24">
            <img 
              src="/images/red_velvet_cake.jpg" 
              alt="Signature Cake" 
              className="w-full h-full object-cover rounded-[100px] rounded-tr-none shadow-2xl"
            />
          </motion.div>
          
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-10 -left-10 md:bottom-20 md:-left-20 w-32 h-32 bg-warm-white rounded-full flex items-center justify-center p-2 shadow-2xl z-30"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full animate-spin-slow">
              <path id="curve" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="transparent" />
              <text className="text-[14px] font-bold fill-ocean-blue font-display tracking-[0.2em]">
                <textPath href="#curve">
                  MADE FRESH • EVERY DAY •
                </textPath>
              </text>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-coral text-2xl">✦</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
