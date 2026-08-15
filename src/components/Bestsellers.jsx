import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const products = [
  { id: 1, name: "Chocolate Truffle Cake", price: "$45", img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
  { id: 2, name: "Red Velvet Cake", price: "$50", img: "/images/red_velvet_cake.jpg" },
  { id: 3, name: "Butter Croissant", price: "$4", img: "/images/butter_croissant.jpg" },
  { id: 4, name: "Chicken Puff", price: "$5", img: "https://images.unsplash.com/photo-1626079201997-6a4a287a32bd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
  { id: 5, name: "Chocolate Brownie", price: "$6", img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
  { id: 6, name: "Fresh Cream Pastry", price: "$8", img: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }
];

export default function Bestsellers() {
  return (
    <section className="py-32 px-6 md:px-12 bg-warm-white overflow-hidden">
      <div className="max-w-7xl mx-auto mb-16 flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <h2 className="text-5xl md:text-7xl font-display font-black text-ocean-blue leading-none">
            WHAT'S<br />BAKING?
          </h2>
        </div>
        <button className="flex items-center gap-2 text-coral font-bold hover:text-ocean-blue transition-colors group">
          VIEW ALL 
          <ArrowRight className="group-hover:translate-x-2 transition-transform" />
        </button>
      </div>

      <div className="flex overflow-x-auto hide-scrollbar gap-8 pb-12 pt-4 px-4 -mx-4 snap-x">
        {products.map((product, index) => (
          <motion.div 
            key={product.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -10, rotate: index % 2 === 0 ? 2 : -2 }}
            className="min-w-[280px] md:min-w-[350px] aspect-[3/4] relative group snap-center cursor-pointer rounded-2xl overflow-hidden shadow-lg"
          >
            <div className="absolute inset-0 bg-dark-ocean/20 group-hover:bg-dark-ocean/40 transition-colors z-10" />
            <img 
              src={product.img} 
              alt={product.name} 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            
            <div className="absolute bottom-0 left-0 right-0 p-6 z-20 translate-y-4 group-hover:translate-y-0 transition-transform">
              <h3 className="text-2xl font-display font-bold text-white mb-1">{product.name}</h3>
              <p className="text-seafoam font-bold text-lg mb-4">{product.price}</p>
              
              <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="w-full bg-white text-ocean-blue font-bold py-3 rounded-full hover:bg-coral hover:text-white transition-colors">
                  Add to Enquiry
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
