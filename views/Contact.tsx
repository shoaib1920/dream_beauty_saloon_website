
import React from 'react';
import { Mail, Phone, MapPin, Instagram, MessageCircle, Send, Clock } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Contact: React.FC = () => {
  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsapp.replace('+', '')}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send an email or message
    alert("Thank you! Your message has been sent. We'll get back to you shortly.");
  };

  return (
    <div className="py-24 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <header className="text-center mb-16 space-y-4">
          <div className="inline-block px-4 py-1 bg-gold/10 border border-gold/20 rounded-full text-gold text-xs font-bold tracking-widest uppercase">
            Connect With Us
          </div>
          <h1 className="text-5xl font-cinzel font-bold text-charcoal">Get In Touch</h1>
          <p className="text-gray-500 max-w-2xl mx-auto italic">
            Sunnyside's favorite salon is waiting for you. Book your transformation today.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {/* Contact Methods */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-8">
              <h3 className="text-xl font-bold border-b border-gray-50 pb-4">Our Details</h3>
              
              <div className="flex items-start gap-4 group">
                <div className="bg-green-100 p-3 rounded-2xl text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors"><MessageCircle /></div>
                <div>
                  <p className="font-bold text-sm">WhatsApp (Fastest)</p>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-purple-deep hover:text-gold transition-colors font-medium">{BUSINESS_INFO.phone}</a>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="bg-purple-100 p-3 rounded-2xl text-purple-deep group-hover:bg-purple-deep group-hover:text-white transition-colors"><Phone /></div>
                <div>
                  <p className="font-bold text-sm">Phone</p>
                  <a href={`tel:${BUSINESS_INFO.phone}`} className="text-sm text-gray-500 hover:text-purple-deep transition-colors">{BUSINESS_INFO.phone}</a>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="bg-gold/10 p-3 rounded-2xl text-gold group-hover:bg-gold group-hover:text-white transition-colors"><Mail /></div>
                <div>
                  <p className="font-bold text-sm">Email</p>
                  <a href={`mailto:${BUSINESS_INFO.email}`} className="text-sm text-gray-500 hover:text-gold transition-colors">{BUSINESS_INFO.email}</a>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="bg-rose-100 p-3 rounded-2xl text-rose-gold group-hover:bg-rose-gold group-hover:text-white transition-colors"><MapPin /></div>
                <div>
                  <p className="font-bold text-sm">Location</p>
                  <p className="text-sm text-gray-500">{BUSINESS_INFO.location}</p>
                </div>
              </div>
            </div>

            <div className="bg-purple-deep text-white p-8 rounded-3xl shadow-lg space-y-4 relative overflow-hidden">
               <div className="absolute -right-4 -bottom-4 opacity-10">
                 <Clock size={120} />
               </div>
               <h4 className="text-gold font-bold uppercase tracking-widest text-xs">Availability</h4>
               <p className="font-cinzel text-xl">Flexible Scheduling</p>
               <p className="text-sm text-white/70 leading-relaxed">
                 We understand your busy lifestyle. Whether it's a late-night graduation prep or an early morning wedding, we're here for you. Just message us!
               </p>
               <a href={whatsappUrl} className="relative z-10 block w-full text-center bg-gold hover:bg-[#c2a032] text-white py-3 rounded-xl font-bold mt-4 transition-all">
                 Message Now
               </a>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-gray-100 h-full">
               <h3 className="text-2xl font-cinzel mb-8 text-charcoal">Send us a Message</h3>
               <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit}>
                 <div className="space-y-2">
                   <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Full Name</label>
                   <input required type="text" className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-gold/50 transition-all" placeholder="Enter your name" />
                 </div>
                 <div className="space-y-2">
                   <label className="text-xs font-bold uppercase tracking-widest text-gray-400">WhatsApp Number</label>
                   <input required type="tel" className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-gold/50 transition-all" placeholder="+27 ..." />
                 </div>
                 <div className="md:col-span-2 space-y-2">
                   <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Service Needed</label>
                   <select className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-gold/50 transition-all appearance-none cursor-pointer">
                     <option>Braiding (Small/Medium/Large)</option>
                     <option>Weave Install / Wig Refresh</option>
                     <option>Makeup (Natural / Glam / Bridal)</option>
                     <option>Nail Art / Pedicure</option>
                     <option>Other / Not Sure</option>
                   </select>
                 </div>
                 <div className="md:col-span-2 space-y-2">
                   <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Preferred Date & Time</label>
                   <input type="datetime-local" className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-gold/50 transition-all" />
                 </div>
                 <div className="md:col-span-2 space-y-2">
                   <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Message / Special Requests</label>
                   <textarea rows={4} className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-gold/50 transition-all resize-none" placeholder="Tell us about the look you want..."></textarea>
                 </div>
                 <div className="md:col-span-2 pt-4">
                   <button type="submit" className="w-full bg-purple-deep hover:bg-black text-white py-5 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-3">
                     <Send size={20} /> Send Inquiry
                   </button>
                   <p className="text-center text-[10px] text-gray-400 mt-4 uppercase tracking-[0.2em]">
                     We typically respond within 15 minutes
                   </p>
                 </div>
               </form>
            </div>
          </div>
        </div>

        {/* Map Placeholder for consistent UX */}
        <div className="mt-24 rounded-[3rem] overflow-hidden shadow-2xl h-[450px] border-4 border-white">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m2!1m3!1d14371.748375837!2d28.2141974!3d-25.756041!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e956108169994c9%3A0x8e82a3d007f3d73!2sSunnyside%2C%20Pretoria!5e0!3m2!1sen!2sza!4v1715000000000!5m2!1sen!2sza" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy"
            title="Salon Location"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;
