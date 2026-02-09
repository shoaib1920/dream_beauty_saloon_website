
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './views/Home';
import Prices from './views/Prices';
import Gallery from './views/Gallery';
import Contact from './views/Contact';
import ServiceDetail from './views/ServiceDetail';
import Booking from './views/Booking';
import Blog from './views/Blog';
import StyleAssistant from './components/StyleAssistant';

const About = () => (
  <div className="py-40 container mx-auto px-6">
    <div className="max-w-3xl mx-auto space-y-16">
      <header className="text-center space-y-6">
        <span className="text-xs font-bold text-gold uppercase tracking-[0.5em]">The Legacy</span>
        <h1 className="text-6xl md:text-8xl font-cinzel font-bold">Our Story</h1>
        <p className="text-gold font-bold italic text-xl">More than just a look, it's a style.</p>
      </header>
      <div className="prose prose-lg text-gray-600 space-y-8 leading-relaxed font-light">
        <p>
          Dream Beauty Saloon was born from a passion for making every woman feel like royalty. Located in the vibrant heart of Sunnyside, Pretoria, we're more than a salon – we're a beauty movement.
        </p>
        <p>
          We believe beauty is personal, transformative, and should be accessible to everyone. What started as a small dream has grown into Pretoria's go-to destination for trendsetting hair, flawless nails, and camera-ready makeup.
        </p>
        <div className="py-12 border-y border-gold/10">
          <p className="font-cinzel text-charcoal text-3xl text-center italic leading-tight">
            "Our clients don't just leave looking good – they leave feeling <span className="text-gold">UNSTOPPABLE</span>."
          </p>
        </div>
        <p>
          At Dream Beauty, we stay ahead of global trends while celebrating local Sunnyside culture. Whether you're a student preparing for graduation or a bride-to-be, we dedicate ourselves to your unique transformation.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-12">
        <div className="bg-gray-50 p-12 rounded-[3rem] space-y-6">
          <h3 className="text-2xl font-cinzel font-bold">Our Mission</h3>
          <p className="text-sm font-light text-gray-500 leading-relaxed">To empower every client through expert beauty services that celebrate individuality, enhance confidence, and create Instagram-worthy moments.</p>
        </div>
        <div className="bg-gray-50 p-12 rounded-[3rem] space-y-6">
          <h3 className="text-2xl font-cinzel font-bold">Our Values</h3>
          <ul className="text-sm space-y-4 text-gray-500 font-medium">
            <li className="flex items-center gap-3"><span className="text-gold">✨</span> Excellence in every style</li>
            <li className="flex items-center gap-3"><span className="text-gold">✨</span> Inclusivity for all hair types</li>
            <li className="flex items-center gap-3"><span className="text-gold">✨</span> Innovation & new trends</li>
            <li className="flex items-center gap-3"><span className="text-gold">✨</span> Community upliftment</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
);

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Prices />} />
          <Route path="/prices" element={<Prices />} />
          <Route path="/service/:serviceId" element={<ServiceDetail />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <StyleAssistant />
      </Layout>
    </Router>
  );
};

export default App;
