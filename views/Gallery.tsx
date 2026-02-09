
import React, { useState } from 'react';
import BeforeAfter from '../components/BeforeAfter';

const Gallery: React.FC = () => {
  const [filter, setFilter] = useState('All');
  
  const categories = ['All', 'Braids', 'Weaves', 'Nails', 'Makeup'];
  
  const items = [
    { id: 1, cat: 'Braids', label: 'Knotless Slay', img: 'https://plus.unsplash.com/premium_photo-1694618624745-8137ebd10fee?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8QnJhaWRpbmclMjBTZXJ2aWNlc3xlbnwwfHwwfHx8MA%3D%3D' },
    { id: 2, cat: 'Braids', label: 'Jumbo Box Braids', img: 'https://plus.unsplash.com/premium_photo-1694618624196-24a13728330e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDExfHx8ZW58MHx8fHx8' },
    { id: 3, cat: 'Weaves', label: 'Frontal Install', img: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80&w=800' },
    { id: 4, cat: 'Makeup', label: 'Bridal Glow', img: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800' },
    { id: 5, cat: 'Nails', label: 'Acrylic Glam', img: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&q=80&w=800' },
    { id: 6, cat: 'Braids', label: 'Cornrow Design', img: 'https://media.istockphoto.com/id/2217480000/photo/thoughtful-woman-with-long-black-dreadlocks.jpg?s=612x612&w=0&k=20&c=Hgt5fVdnnHxeDXdHy_tHF4f04_GUFun2-XfyqxtKTsg=' },
    { id: 7, cat: 'Weaves', label: 'Bob Wig Cut', img: 'https://images.unsplash.com/photo-1605980776566-0486c3ac7617?auto=format&fit=crop&q=80&w=800' },
    { id: 8, cat: 'Makeup', label: 'Night Glam', img: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=800' },
  ];

  const filteredItems = filter === 'All' ? items : items.filter(i => i.cat === filter);

  return (
    <div className="py-24 bg-white mt-20">
      <div className="container mx-auto px-4">
        <header className="text-center mb-16 space-y-4">
          <h1 className="text-5xl font-cinzel font-bold text-charcoal">Portfolio</h1>
          <p className="text-gray-500 max-w-2xl mx-auto italic">Explore our latest transformations and find your next look.</p>
        </header>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                filter === c ? 'bg-purple-deep text-white shadow-lg' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Masonry Grid Simulation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map(item => (
            <div key={item.id} className="relative group overflow-hidden rounded-2xl aspect-[3/4] shadow-md">
              <img src={item.img} alt={item.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end">
                <span className="text-gold text-xs font-bold uppercase tracking-widest">{item.cat}</span>
                <h3 className="text-white font-bold text-lg">{item.label}</h3>
                <button className="mt-4 text-white text-xs font-bold border border-white/30 px-4 py-2 rounded-lg hover:bg-white hover:text-charcoal transition-colors">
                  Book This Look
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 space-y-12">
           <div className="text-center">
             <h2 className="text-3xl font-cinzel mb-4">Before & After</h2>
             <p className="text-gray-400 text-sm">Tap images to see the magic</p>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
             <BeforeAfter 
               beforeImg="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=800" 
               afterImg="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800" 
               label="Lace Wig Refresh"
             />
             <BeforeAfter 
               beforeImg="https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=800" 
               afterImg="https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&q=80&w=800" 
               label="Acrylic Ombre Set"
             />
           </div>
        </div>
      </div>
    </div>
  );
};

export default Gallery;
