
import React from 'react';
import { Link } from 'react-router-dom';
// Added BUSINESS_INFO to the imports
import { SERVICES, BUSINESS_INFO } from '../constants';
import { GraduationCap, Gift, Users, ChevronRight, Check } from 'lucide-react';

const Prices: React.FC = () => {
  return (
    <div className="bg-[#FAFAFA] min-h-screen pt-40 pb-32">
      <div className="container mx-auto px-6">
        <header className="text-center mb-24 space-y-6">
          <span className="text-xs font-bold text-gold uppercase tracking-[0.5em]">Investment</span>
          <h1 className="text-6xl md:text-8xl font-cinzel font-bold text-charcoal">Menu & Pricing</h1>
          <p className="text-gray-400 max-w-2xl mx-auto font-light leading-relaxed italic">
            Luxury experiences at accessible prices. Click any service for a detailed description and estimated duration.
          </p>
        </header>

        {/* Premium Offerings Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {[
            { label: 'Student Privilege', desc: '10% OFF with Valid ID', icon: <GraduationCap className="text-purple-deep" />, color: 'bg-purple-100/50' },
            { label: 'Group Artistry', desc: '15% OFF for 4+ Guests', icon: <Users className="text-rose-gold" />, color: 'bg-rose-100/50' },
            { label: 'Dream Royalty', desc: '15% OFF on 5th Visit', icon: <Gift className="text-gold" />, color: 'bg-gold/10' },
            { label: 'Social Referral', desc: 'R50 Credit for Both', icon: <Check className="text-green-600" />, color: 'bg-green-100/50' },
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col items-center text-center gap-4 transition-transform hover:-translate-y-2">
              <div className={`${item.color} p-4 rounded-3xl`}>
                {item.icon}
              </div>
              <div>
                <p className="font-cinzel font-bold text-charcoal text-lg">{item.label}</p>
                <p className="text-[10px] uppercase tracking-widest text-gray-400 mt-1">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Price Sections */}
        <div className="space-y-16">
          {SERVICES.map((category) => (
            <div key={category.title} className="bg-white rounded-[3rem] overflow-hidden shadow-sm border border-gray-100">
              <div className="bg-charcoal px-10 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-2 text-center md:text-left">
                  <h2 className="text-white font-cinzel text-3xl font-bold">{category.title}</h2>
                  <p className="text-gold/60 text-[10px] uppercase tracking-[0.3em] font-bold">Premium Collections</p>
                </div>
                <div className="px-6 py-2 bg-white/5 border border-white/10 rounded-full text-white/50 text-[10px] uppercase tracking-widest font-bold">
                  Tap to explore
                </div>
              </div>
              <div className="p-10 md:p-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-20 gap-y-10">
                  {category.items.map((item) => (
                    <Link 
                      key={item.id} 
                      to={`/service/${item.id}`}
                      className="flex justify-between items-start border-b border-gray-100 pb-6 group hover:border-gold transition-all"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center gap-3">
                          <p className="text-xl font-cinzel font-bold text-charcoal group-hover:text-gold transition-colors">{item.name}</p>
                          <ChevronRight size={16} className="text-gray-200 group-hover:text-gold group-hover:translate-x-1 transition-all" />
                        </div>
                        {item.duration && (
                          <div className="flex items-center gap-2 text-gray-400 uppercase tracking-[0.2em] text-[10px]">
                            <span className="w-1 h-1 bg-gold rounded-full"></span>
                            {item.duration}
                          </div>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="font-cinzel font-bold text-2xl text-purple-deep">{item.price}</p>
                        <p className="text-[8px] uppercase tracking-[0.2em] text-gray-300 mt-1">Starting from</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 max-w-4xl mx-auto bg-white rounded-[3rem] p-12 text-center border border-gold/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 blur-3xl rounded-full"></div>
          <div className="relative z-10 space-y-4">
            <h4 className="text-xs font-bold text-gold uppercase tracking-[0.5em] mb-4">The Fine Print</h4>
            <p className="text-charcoal/80 text-lg font-light leading-relaxed max-w-2xl mx-auto italic">
              "Every style is a unique collaboration. Prices may vary based on hair length, complexity, and specific artistic requirements. Consultations are complimentary."
            </p>
            <div className="pt-8">
               <a href={`https://wa.me/${BUSINESS_INFO.whatsapp.replace('+', '')}`} className="bg-charcoal text-white px-10 py-4 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-gold transition-colors">
                 Inquire About Custom Styles
               </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Prices;
