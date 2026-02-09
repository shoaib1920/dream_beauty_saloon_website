
import React, { useState } from 'react';
import { SERVICES, BUSINESS_INFO } from '../constants';
import { MessageCircle, CheckCircle, Calendar, Scissors, Clock } from 'lucide-react';

const Booking: React.FC = () => {
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    category: '',
    service: '',
    date: '',
    time: '',
    notes: ''
  });

  const generateWhatsAppLink = () => {
    const message = `Hi Dream Beauty! I'd like to book an appointment:
👑 Service: ${bookingData.category} - ${bookingData.service}
📅 Date: ${bookingData.date}
⏰ Time: ${bookingData.time}
📝 Notes: ${bookingData.notes || 'None'}
Looking forward to it!`;
    return `https://wa.me/${BUSINESS_INFO.whatsapp.replace('+', '')}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="bg-[#FAFAFA] min-h-screen pt-40 pb-32">
      <div className="container mx-auto px-6 max-w-4xl">
        <header className="text-center mb-16 space-y-4">
          <span className="text-xs font-bold text-gold uppercase tracking-[0.5em]">Reservation</span>
          <h1 className="text-5xl md:text-7xl font-cinzel font-bold text-charcoal">Book Your Slot</h1>
          <p className="text-gray-500 font-light italic">Sunnyside's elite beauty experience is just a few steps away.</p>
        </header>

        <div className="bg-white rounded-[3rem] shadow-sm border border-gray-100 overflow-hidden">
          {/* Progress Bar */}
          <div className="flex h-2 bg-gray-50">
            {[1, 2, 3].map(s => (
              <div 
                key={s} 
                className={`flex-grow transition-all duration-500 ${step >= s ? 'bg-gold' : 'bg-transparent'}`}
              />
            ))}
          </div>

          <div className="p-12 md:p-16">
            {step === 1 && (
              <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gold/10 rounded-2xl text-gold"><Scissors /></div>
                  <h3 className="text-2xl font-cinzel font-bold">What service do you need?</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {SERVICES.map(cat => (
                    <button
                      key={cat.title}
                      onClick={() => {
                        setBookingData({ ...bookingData, category: cat.title });
                        setStep(2);
                      }}
                      className="p-8 rounded-3xl border border-gray-100 hover:border-gold hover:bg-gold/5 transition-all text-left group"
                    >
                      <p className="font-bold text-lg group-hover:text-gold transition-colors">{cat.title}</p>
                      <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest">{cat.items.length} styles available</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gold/10 rounded-2xl text-gold"><Scissors /></div>
                  <h3 className="text-2xl font-cinzel font-bold">Pick your specific style</h3>
                </div>
                <div className="grid grid-cols-1 gap-3">
                  {SERVICES.find(c => c.title === bookingData.category)?.items.map(item => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setBookingData({ ...bookingData, service: item.name });
                        setStep(3);
                      }}
                      className="flex justify-between items-center p-6 rounded-2xl bg-gray-50 hover:bg-gold hover:text-white transition-all group"
                    >
                      <span className="font-bold">{item.name}</span>
                      <span className="text-gold font-cinzel group-hover:text-white">{item.price}</span>
                    </button>
                  ))}
                </div>
                <button onClick={() => setStep(1)} className="text-xs text-gray-400 uppercase tracking-widest font-bold hover:text-gold underline">Back to categories</button>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gold/10 rounded-2xl text-gold"><Calendar /></div>
                  <h3 className="text-2xl font-cinzel font-bold">When should we see you?</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Preferred Date</label>
                    <input 
                      type="date" 
                      onChange={(e) => setBookingData({...bookingData, date: e.target.value})}
                      className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-gold/50" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Preferred Time</label>
                    <input 
                      type="time" 
                      onChange={(e) => setBookingData({...bookingData, time: e.target.value})}
                      className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-gold/50" 
                    />
                  </div>
                </div>
                <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Any special requests?</label>
                    <textarea 
                      rows={3}
                      onChange={(e) => setBookingData({...bookingData, notes: e.target.value})}
                      className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-gold/50 resize-none"
                      placeholder="E.g. hair length, specific color extensions..."
                    ></textarea>
                </div>
                
                <div className="pt-8 space-y-4">
                  <a 
                    href={generateWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-purple-deep hover:bg-black text-white py-5 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-3"
                  >
                    <MessageCircle size={24} /> Confirm on WhatsApp
                  </a>
                  <p className="text-center text-[10px] text-gray-400 uppercase tracking-widest font-bold">We respond instantly to all bookings</p>
                </div>
                <button onClick={() => setStep(2)} className="text-xs text-gray-400 uppercase tracking-widest font-bold hover:text-gold underline">Change service</button>
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center gap-6">
          <div className="flex gap-12 text-xs font-bold uppercase tracking-widest text-gray-400">
            <div className="flex items-center gap-2"><CheckCircle size={16} className="text-gold" /> Student Friendly</div>
            <div className="flex items-center gap-2"><CheckCircle size={16} className="text-gold" /> Always Available</div>
            <div className="flex items-center gap-2"><CheckCircle size={16} className="text-gold" /> Premium Products</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
