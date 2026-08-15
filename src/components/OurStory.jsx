import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const timeline = [
  { id: 1, title: "Fresh Ingredients", desc: "Locally sourced and carefully selected." },
  { id: 2, title: "Handcrafted", desc: "Mixed and shaped by passionate bakers." },
  { id: 3, title: "Freshly Baked", desc: "Golden crusts and warm centers." },
  { id: 4, title: "Delivered With Care", desc: "Straight to your hands, ready to enjoy." }
];

export default function OurStory() {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <section id="our-story" className="py-24 px-6 md:px-12 bg-seafoam/10 overflow-hidden relative">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
        
        {/* Left: Images */}
        <div className="w-full lg:w-1/2 relative min-h-[500px]">
          <motion.div style={{ y: y1 }} className="absolute top-0 left-0 w-2/3 aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl z-20">
            <img 
              src="/images/bakery_bread.jpg" 
              alt="Baker at work" 
              className="w-full h-full object-cover"
            />
          </motion.div>
          <motion.div style={{ y: y2 }} className="absolute bottom-10 right-0 w-2/3 aspect-square rounded-full overflow-hidden shadow-xl z-10 border-8 border-warm-white">
            <img 
              src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Fresh pastries" 
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        {/* Right: Content */}
        <div className="w-full lg:w-1/2">
          <h2 className="text-4xl md:text-6xl font-display font-black text-ocean-blue mb-8 leading-[1.1]">
            FROM SIMPLE INGREDIENTS <br/>
            <span className="text-coral">TO HAPPY MOMENTS.</span>
          </h2>
          <p className="text-lg text-dark-ocean/80 mb-12">
            At Andaman Bakes, we believe that the best things in life are baked fresh. 
            We combine premium ingredients with island-inspired creativity to bring you flavors 
            that make every bite a celebration.
          </p>

          <div className="relative">
            <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-ocean-blue/20"></div>
            <div className="space-y-8">
              {timeline.map((step, index) => (
                <motion.div 
                  key={step.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: index * 0.2 }}
                  className="relative pl-10"
                >
                  <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-ocean-blue border-4 border-warm-white shadow-sm z-10"></div>
                  <h3 className="text-xl font-display font-bold text-ocean-blue mb-1">{step.title}</h3>
                  <p className="text-dark-ocean/70">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
