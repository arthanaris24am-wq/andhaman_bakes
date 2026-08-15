import React from 'react';
import { Camera, Share2, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dark-ocean text-white pt-24 pb-12 px-6 md:px-12 border-t-8 border-coral">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="lg:col-span-2">
            <h2 className="text-4xl md:text-5xl font-display font-black text-seafoam tracking-tighter mb-4">
              ANDAMAN BAKES
            </h2>
            <p className="text-white/70 text-lg max-w-sm mb-8">
              Freshly baked. Always worth sharing. Tropical vibes and modern bakery culture combined.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-coral transition-colors">
                <Camera size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-coral transition-colors">
                <Share2 size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-coral transition-colors">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-xl mb-6 text-white">Explore</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-white/70 hover:text-seafoam transition-colors">Home</a></li>
              <li><a href="#menu" className="text-white/70 hover:text-seafoam transition-colors">Menu</a></li>
              <li><a href="#cakes" className="text-white/70 hover:text-seafoam transition-colors">Cakes</a></li>
              <li><a href="#gallery" className="text-white/70 hover:text-seafoam transition-colors">Gallery</a></li>
              <li><a href="#contact" className="text-white/70 hover:text-seafoam transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-xl mb-6 text-white">Contact</h4>
            <ul className="space-y-4 text-white/70">
              <li>+91 98765 43210</li>
              <li>hello@andamanbakes.com</li>
              <li>Karungalpatty, Salem, Tamil Nadu</li>
              <li className="pt-4 text-seafoam">Mon - Sun: 8:00 AM - 10:00 PM</li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4 text-white/50 text-sm">
          <p>© 2026 Andaman Bakes. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
