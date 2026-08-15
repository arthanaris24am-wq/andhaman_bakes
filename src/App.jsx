import React from 'react';
import CustomCursor from './components/CustomCursor';
import FloatingNavbar from './components/FloatingNavbar';
import HeroEditorial from './components/HeroEditorial';
import Marquee from './components/Marquee';
import Bestsellers from './components/Bestsellers';
import InteractiveMenu from './components/InteractiveMenu';
import OurStory from './components/OurStory';
import SignatureCakes from './components/SignatureCakes';
import Gallery from './components/Gallery';
import WhyAndaman from './components/WhyAndaman';
import SocialPreview from './components/SocialPreview';
import Testimonials from './components/Testimonials';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-warm-white min-h-screen text-dark-ocean relative overflow-x-hidden">
      <CustomCursor />
      <FloatingNavbar />
      
      <main>
        <HeroEditorial />
        <Marquee />
        <Bestsellers />
        <InteractiveMenu />
        <OurStory />
        <SignatureCakes />
        <Gallery />
        <WhyAndaman />
        <SocialPreview />
        <Testimonials />
        <FinalCTA />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
