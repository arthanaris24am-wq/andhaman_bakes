import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    text: "Beautiful cakes, amazing taste and such a lovely presentation. Will definitely order again!",
    author: "Sarah J.",
    rating: 5
  },
  {
    id: 2,
    text: "The tropical mango cake was the highlight of our party. Absolutely delicious and perfectly balanced.",
    author: "Michael T.",
    rating: 5
  },
  {
    id: 3,
    text: "Best croissants in the city. They have that perfect flaky crunch and buttery center.",
    author: "Emma W.",
    rating: 5
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const variants = {
    enter: (direction) => ({ x: direction > 0 ? 1000 : -1000, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (direction) => ({ x: direction < 0 ? 1000 : -1000, opacity: 0 })
  };

  return (
    <section className="py-32 px-6 md:px-12 bg-seafoam/20 overflow-hidden relative">
      <div className="max-w-4xl mx-auto relative h-[400px] md:h-[300px] flex flex-col justify-center">
        
        <div className="flex justify-center mb-12">
          <div className="flex gap-1 text-coral">
            {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={24} />)}
          </div>
        </div>

        <div className="relative w-full h-full">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ x: { type: "spring", stiffness: 300, damping: 30 }, opacity: { duration: 0.2 } }}
              className="absolute inset-0 flex flex-col items-center justify-center text-center"
            >
              <h3 className="text-3xl md:text-5xl font-display font-bold text-ocean-blue mb-8 leading-tight">
                "{testimonials[currentIndex].text}"
              </h3>
              <p className="text-xl text-dark-ocean/80 font-medium">
                — {testimonials[currentIndex].author}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between pointer-events-none px-4 md:-mx-16">
          <button onClick={prev} className="pointer-events-auto w-12 h-12 rounded-full bg-white text-ocean-blue flex items-center justify-center hover:bg-ocean-blue hover:text-white transition-colors shadow-lg">
            <ChevronLeft size={24} />
          </button>
          <button onClick={next} className="pointer-events-auto w-12 h-12 rounded-full bg-white text-ocean-blue flex items-center justify-center hover:bg-ocean-blue hover:text-white transition-colors shadow-lg">
            <ChevronRight size={24} />
          </button>
        </div>

      </div>
    </section>
  );
}
