
import React, { useState } from 'react';

interface BeforeAfterProps {
  beforeImg: string;
  afterImg: string;
  label: string;
}

const BeforeAfter: React.FC<BeforeAfterProps> = ({ beforeImg, afterImg, label }) => {
  const [showAfter, setShowAfter] = useState(false);

  return (
    <div className="relative overflow-hidden rounded-2xl aspect-[4/5] group cursor-pointer" onClick={() => setShowAfter(!showAfter)}>
      <img 
        src={showAfter ? afterImg : beforeImg} 
        alt={label}
        className="w-full h-full object-cover transition-opacity duration-500"
      />
      <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
        {showAfter ? 'After' : 'Before'}
      </div>
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 translate-y-4 group-hover:translate-y-0 transition-transform">
        <p className="text-white font-bold text-lg">{label}</p>
        <p className="text-gold text-sm">Click to see transformation</p>
      </div>
    </div>
  );
};

export default BeforeAfter;
