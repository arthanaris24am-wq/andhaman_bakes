import React from 'react';
import { motion } from 'framer-motion';

export default function Marquee() {
  const text = "FRESH DAILY • HANDCRAFTED • MADE WITH LOVE • ANDAMAN BAKES • ";
  const repeatText = text.repeat(4);

  return (
    <div className="w-full bg-ocean-blue py-6 overflow-hidden flex whitespace-nowrap border-y-4 border-coral rotate-1 scale-110 -mx-4 z-20 relative shadow-2xl">
      <motion.div
        className="flex text-4xl md:text-5xl font-display font-black text-warm-white tracking-widest"
        animate={{
          x: [0, -1000]
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 15,
            ease: "linear",
          },
        }}
      >
        <span className="shrink-0">{repeatText}</span>
      </motion.div>
    </div>
  );
}
