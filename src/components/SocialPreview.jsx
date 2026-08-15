import React from 'react';
import { Camera } from 'lucide-react';
import { motion } from 'framer-motion';

const posts = [
  "/images/butter_croissant.jpg",
  "/images/instagram_post_bakery.jpg",
  "/images/instagram_post_bakery.jpg",
  "https://images.unsplash.com/photo-1626079201997-6a4a287a32bd?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
  "/images/mushroom_quiche.jpg"
];

export default function SocialPreview() {
  return (
    <section className="py-24 px-6 md:px-12 bg-warm-white overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-display font-black text-ocean-blue mb-4">FOLLOW THE CRUMBS</h2>
          <p className="text-xl text-dark-ocean/70 font-medium mb-6">@andamanbakes</p>
          <button className="flex items-center gap-2 mx-auto bg-ocean-blue text-white px-8 py-3 rounded-full font-bold hover:bg-coral transition-colors">
            <Camera size={20} />
            Follow Us
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 w-full">
          {posts.map((post, idx) => (
            <motion.a 
              href="#" 
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative aspect-square rounded-2xl overflow-hidden group block"
            >
              <div className="absolute inset-0 bg-ocean-blue/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-center justify-center">
                <Camera className="text-white w-10 h-10 transform scale-50 group-hover:scale-100 transition-transform duration-300" />
              </div>
              <img 
                src={post} 
                alt="Instagram post" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
}
