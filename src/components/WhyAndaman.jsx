import React from 'react';
import { Leaf, Award, Cake, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  { icon: Clock, title: "Fresh Every Day", desc: "Baked from scratch every single morning." },
  { icon: Leaf, title: "Quality Ingredients", desc: "No artificial preservatives, ever." },
  { icon: Cake, title: "Custom Cakes", desc: "Made precisely for your special moments." },
  { icon: Award, title: "Fast Enquiries", desc: "Quick responses for all your orders." }
];

export default function WhyAndaman() {
  return (
    <section className="py-24 px-6 md:px-12 bg-white border-t border-ocean-blue/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <h2 className="text-4xl md:text-6xl font-display font-black text-ocean-blue mb-6">
              WHY <br/>ANDAMAN BAKES
            </h2>
            <p className="text-xl text-dark-ocean/70 max-w-md">
              We're not just another bakery. We're a tropical escape in every bite, committed to uncompromising quality and creativity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {features.map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="w-14 h-14 rounded-2xl bg-seafoam/20 text-ocean-blue flex items-center justify-center mb-6">
                  <feature.icon size={28} />
                </div>
                <h3 className="text-2xl font-display font-bold text-ocean-blue mb-2">{feature.title}</h3>
                <p className="text-dark-ocean/70">{feature.desc}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
