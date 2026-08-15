import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const categories = ["ALL", "CAKES", "PASTRIES", "SAVOURIES", "BREADS", "COOKIES", "DRINKS"];

const allProducts = [
  { id: 1, name: "Mango Tropical Cake", category: "CAKES", desc: "Fresh mango layers with light cream.", price: "$55", img: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
  { id: 2, name: "Almond Croissant", category: "PASTRIES", desc: "Flaky, buttery and loaded with almonds.", price: "$6", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
  { id: 3, name: "Mushroom Quiche", category: "SAVOURIES", desc: "Warm savory tart with wild mushrooms.", price: "$12", img: "/images/mushroom_quiche.jpg" },
  { id: 4, name: "Sourdough Loaf", category: "BREADS", desc: "Naturally leavened artisan bread.", price: "$8", img: "/images/sourdough_loaf.jpg" },
  { id: 5, name: "Sea Salt Choco Chip", category: "COOKIES", desc: "Gooey center with a salty finish.", price: "$4", img: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
  { id: 6, name: "Island Iced Latte", category: "DRINKS", desc: "Cold brew with coconut milk.", price: "$6", img: "/images/island_iced_latte.jpg" },
];

export default function InteractiveMenu() {
  const [activeTab, setActiveTab] = useState("ALL");

  const filteredProducts = activeTab === "ALL" 
    ? allProducts 
    : allProducts.filter(p => p.category === activeTab);

  return (
    <section id="menu" className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-display font-black text-ocean-blue mb-4">OUR MENU</h2>
          <p className="text-dark-ocean/70 max-w-xl mx-auto">Explore our wide variety of freshly baked goods, made from scratch every single day.</p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              className={`relative px-6 py-3 rounded-full text-sm font-bold transition-colors ${
                activeTab === category ? 'text-white' : 'text-ocean-blue hover:bg-seafoam/20'
              }`}
            >
              {activeTab === category && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-ocean-blue rounded-full"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group flex flex-col bg-warm-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow"
              >
                <div className="w-full aspect-video overflow-hidden">
                  <img 
                    src={product.img} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-display font-bold text-ocean-blue">{product.name}</h3>
                    <span className="text-coral font-bold">{product.price}</span>
                  </div>
                  <p className="text-dark-ocean/70 text-sm mb-6 flex-1">{product.desc}</p>
                  <button className="w-full py-3 border-2 border-ocean-blue text-ocean-blue rounded-full font-bold hover:bg-ocean-blue hover:text-white transition-colors">
                    Add to Enquiry
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
