import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const images = [
  { id: 1, src: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", span: "md:col-span-2 md:row-span-2", alt: "Cupcakes" },
  { id: 2, src: "/images/butter_croissant.jpg", span: "md:col-span-1 md:row-span-1", alt: "Croissant" },
  { id: 3, src: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", span: "md:col-span-1 md:row-span-2", alt: "Cookies" },
  { id: 4, src: "/images/bakery_bread.jpg", span: "md:col-span-1 md:row-span-1", alt: "Bread" },
  { id: 5, src: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", span: "md:col-span-2 md:row-span-1", alt: "Pastry" },
  { id: 6, src: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", span: "md:col-span-1 md:row-span-1", alt: "Cake" },
];

export default function Gallery() {
  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <section id="gallery" className="py-24 px-6 md:px-12 bg-warm-white">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-16">
          <h2 className="text-4xl md:text-6xl font-display font-black text-ocean-blue mb-4">
            A FEAST FOR <br/>THE EYES.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[250px] gap-4">
          {images.map((img) => (
            <motion.div
              key={img.id}
              layoutId={`img-${img.id}`}
              onClick={() => setSelectedImg(img)}
              className={`gallery-item relative overflow-hidden rounded-2xl cursor-pointer group ${img.span}`}
            >
              <div className="absolute inset-0 bg-ocean-blue/20 group-hover:bg-transparent transition-colors z-10 duration-500" />
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </motion.div>
          ))}
        </div>

      </div>

      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImg(null)}
            className="fixed inset-0 z-[100] bg-dark-ocean/90 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <button 
              className="absolute top-8 right-8 text-white hover:text-coral transition-colors z-50"
              onClick={() => setSelectedImg(null)}
            >
              <X size={40} />
            </button>
            <motion.div
              layoutId={`img-${selectedImg.id}`}
              className="relative max-w-5xl max-h-[90vh] w-full rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={selectedImg.src} 
                alt={selectedImg.alt} 
                className="w-full h-full object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
