
import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle, Clock, Star, Users, Sparkles, Instagram, Camera, MessageCircle, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SERVICES, TESTIMONIALS, BUSINESS_INFO, BLOG_POSTS } from '../constants';
import BeforeAfter from '../components/BeforeAfter';
import StyleQuiz from '../components/StyleQuiz';

const Home: React.FC = () => {
  const [showQuiz, setShowQuiz] = useState(false);
  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsapp.replace('+', '')}`;
  const revealRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1 }
    );

    revealRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const addToRefs = (el: HTMLDivElement | null) => {
    if (el && !revealRefs.current.includes(el)) {
      revealRefs.current.push(el);
    }
  };

  return (
    <div className="overflow-x-hidden">
      {showQuiz && <StyleQuiz onClose={() => setShowQuiz(false)} />}

      {/* Dynamic Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=2070&auto=format&fit=crop" 
            alt="Dream Beauty Saloon Hero" 
            className="w-full h-full object-cover filter brightness-[0.35]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10 text-center text-white space-y-10 max-w-5xl">
          <div className="reveal flex flex-col items-center gap-4" ref={addToRefs}>
            <span className="px-6 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-gold text-xs font-bold tracking-[0.4em] uppercase">
              Sunnyside's Elite Beauty Studio
            </span>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-cinzel font-bold leading-tight tracking-tight">
              ELEVATE YOUR <br />
              <span className="shimmer-gold italic">STYLE</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto font-light leading-relaxed italic">
              Experience the pinnacle of luxury braiding, weaves, and professional beauty in the heart of Pretoria.
            </p>
          </div>

          <div className="reveal flex flex-col sm:flex-row gap-6 justify-center pt-8" ref={addToRefs}>
            <Link 
              to="/booking" 
              className="bg-gold hover:bg-white hover:text-charcoal text-white px-10 py-5 rounded-full text-sm font-bold uppercase tracking-widest transition-all shadow-2xl flex items-center justify-center gap-3 transform hover:-translate-y-1"
            >
              Book Reservation <ArrowRight size={18} />
            </Link>
            <button 
              onClick={() => setShowQuiz(true)}
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-10 py-5 rounded-full text-sm font-bold uppercase tracking-widest transition-all transform hover:-translate-y-1 flex items-center gap-2"
            >
              <Sparkles size={16} /> Take Style Quiz
            </button>
          </div>
          
          <div className="reveal grid grid-cols-1 sm:grid-cols-3 gap-12 pt-20 text-xs font-bold uppercase tracking-[0.3em] text-gray-400" ref={addToRefs}>
            <div className="flex flex-col items-center gap-3">
              <Users className="text-gold" size={24} strokeWidth={1} />
              <span>275+ Royal Clients</span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <Clock className="text-gold" size={24} strokeWidth={1} />
              <span>Available 24/7</span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <Star className="text-gold" size={24} strokeWidth={1} />
              <span>Premium Artistry</span>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-50">
          <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-gold to-transparent animate-pulse"></div>
          <span className="text-[8px] uppercase tracking-widest text-gold font-bold">Scroll</span>
        </div>
      </section>

      {/* Interactive Quiz Teaser */}
      <section className="py-12 bg-white border-y border-gray-50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 bg-purple-deep rounded-[3rem] p-12 text-white relative overflow-hidden">
             <div className="absolute -left-10 top-0 w-60 h-60 bg-gold/10 blur-3xl rounded-full"></div>
             <div className="space-y-4 relative z-10 max-w-xl text-center lg:text-left">
               <h3 className="text-3xl font-cinzel font-bold">Not sure which style matches your vibe?</h3>
               <p className="text-white/60 font-light">Take our 30-second AI-powered style quiz to find your perfect transformation.</p>
             </div>
             <button 
               onClick={() => setShowQuiz(true)}
               className="bg-gold hover:bg-white hover:text-charcoal text-white px-10 py-5 rounded-full text-xs font-bold uppercase tracking-widest transition-all shadow-xl relative z-10"
             >
               Find My Style
             </button>
          </div>
        </div>
      </section>

      {/* Signature Services Section */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="reveal text-center mb-24 space-y-6" ref={addToRefs}>
            <h2 className="text-xs font-bold text-gold uppercase tracking-[0.5em] mb-4">Our Curated Menu</h2>
            <h3 className="text-5xl md:text-7xl font-cinzel font-bold text-charcoal leading-none">Signature Artistry</h3>
            <p className="text-gray-400 max-w-xl mx-auto font-light leading-relaxed">
              Discover a collection of premium services designed to reveal your inner radiance. 
              Precision meets passion in every single strand.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {SERVICES.map((category, idx) => (
              <div 
                key={category.title} 
                className="reveal group flex flex-col" 
                ref={addToRefs}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <div className="relative overflow-hidden rounded-[2.5rem] aspect-[3/4] mb-8 shadow-xl">
                  <img 
                    src={category.imageUrl} 
                    alt={category.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                     <Link 
                      to="/services" 
                      className="bg-white text-charcoal py-4 rounded-2xl text-xs font-bold uppercase tracking-widest text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500"
                    >
                      View Prices
                    </Link>
                  </div>
                </div>
                <div className="px-2">
                  <h4 className="text-2xl font-cinzel font-bold text-purple-deep mb-4">{category.title}</h4>
                  <ul className="space-y-3 mb-6">
                    {category.items.slice(0, 3).map(item => (
                      <li key={item.id} className="flex justify-between items-center text-xs font-medium text-gray-500 border-b border-gray-50 pb-2">
                        <span>{item.name}</span>
                        <span className="text-gold font-bold">{item.price}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to={`/services`} className="text-[10px] font-bold uppercase tracking-widest text-gold hover:text-purple-deep transition-colors flex items-center gap-2">
                    Discover More <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journal Highlight */}
      <section className="py-32 bg-[#FAFAFA]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="reveal space-y-4" ref={addToRefs}>
              <h2 className="text-xs font-bold text-gold uppercase tracking-[0.5em]">The Journal</h2>
              <h3 className="text-5xl font-cinzel font-bold text-charcoal">Beauty Wisdom</h3>
            </div>
            <Link to="/blog" className="reveal flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-gold transition-colors" ref={addToRefs}>
              View All Articles <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {BLOG_POSTS.slice(0, 3).map((post, idx) => (
              <Link key={post.id} to="/blog" className="reveal group" ref={addToRefs} style={{ transitionDelay: `${idx * 150}ms` }}>
                <div className="relative overflow-hidden rounded-[2rem] aspect-[16/10] mb-6 shadow-md">
                   <img src={post.imageUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={post.title} />
                   <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[8px] font-bold uppercase tracking-widest text-gold">
                    {post.category}
                  </div>
                </div>
                <h4 className="text-xl font-cinzel font-bold text-charcoal group-hover:text-gold transition-colors">{post.title}</h4>
                <p className="text-gray-400 text-sm mt-2 line-clamp-2 font-light italic leading-relaxed">{post.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-32 bg-purple-deep text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
          <img src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=2069&auto=format&fit=crop" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="reveal space-y-12" ref={addToRefs}>
            <div className="space-y-4">
              <h2 className="text-xs font-bold text-gold uppercase tracking-[0.5em]">The Dream Ethos</h2>
              <h3 className="text-5xl md:text-7xl font-cinzel font-bold leading-tight">Crafting Confidence, <br />One Look at a Time.</h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
              {[
                { title: 'Trendsetting', desc: 'Innovation in every parting and stitch.', icon: <Sparkles className="text-gold" /> },
                { title: 'Available 24/7', desc: 'Beauty on your schedule, always.', icon: <Clock className="text-gold" /> },
                { title: 'Student Perks', desc: 'Luxury accessible for the ambitious.', icon: <Star className="text-gold" /> },
                { title: 'Digital First', desc: 'Instant WhatsApp booking anytime.', icon: <Instagram className="text-gold" /> },
              ].map((item, idx) => (
                <div key={idx} className="space-y-4 group">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-2xl bg-white/5 border border-white/10 group-hover:bg-gold group-hover:text-white transition-all">
                      {React.cloneElement(item.icon as React.ReactElement, { size: 24, strokeWidth: 1.5 })}
                    </div>
                    <h4 className="font-cinzel font-bold text-xl">{item.title}</h4>
                  </div>
                  <p className="text-gray-400 text-sm font-light leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
            
            <Link to="/booking" className="inline-block bg-white text-purple-deep px-12 py-5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-gold hover:text-white transition-all transform hover:-translate-y-1">
              Start Your Journey
            </Link>
          </div>
          
          <div className="reveal relative" ref={addToRefs}>
             <div className="relative z-10 p-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-[3rem] overflow-hidden">
                <img 
                  src="https://plus.unsplash.com/premium_photo-1694618624447-b44130fa2350?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEzM3x8fGVufDB8fHx8fA%3D%3D" 
                  alt="Dream Stylist" 
                  className="rounded-[2.5rem] shadow-2xl w-full"
                />
             </div>
             {/* Decorative Elements */}
             <div className="absolute -top-10 -right-10 w-40 h-40 bg-gold/20 blur-3xl rounded-full"></div>
             <div className="absolute -bottom-20 -left-10 w-60 h-60 bg-purple-deep blur-3xl rounded-full"></div>
             
             <div className="absolute -bottom-10 right-10 glass-card p-8 rounded-3xl shadow-2xl animate-bounce-subtle">
                <p className="text-5xl font-cinzel font-bold text-gold">4.9/5</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mt-2">Client Satisfaction</p>
             </div>
          </div>
        </div>
      </section>

      {/* Transformations Gallery */}
      <section className="py-32 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="reveal text-center mb-24 space-y-4" ref={addToRefs}>
            <h2 className="text-xs font-bold text-gold uppercase tracking-[0.5em]">The Gallery</h2>
            <h3 className="text-5xl md:text-7xl font-cinzel font-bold text-charcoal">Real Magic</h3>
            <p className="text-gray-400 max-w-xl mx-auto font-light leading-relaxed italic">
              Tap to witness the power of professional styling.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <BeforeAfter 
              beforeImg="https://media.istockphoto.com/id/1350573886/photo/woman-in-beauty-salon-getting-her-braided-hair-moisturised.webp?a=1&b=1&s=612x612&w=0&k=20&c=vtBya7BVXv8T-52kx8XCCmhf-YmpKKCnH93cxuvDpAY="
              afterImg="https://images.unsplash.com/photo-1649934503793-9c869910d54f?q=80&w=2070&auto=format&fit=crop"
              label="Braid Restoration"
            />
            <BeforeAfter 
              beforeImg="https://images.unsplash.com/photo-1595152452543-e5fe785eb367?q=80&w=1935&auto=format&fit=crop"
              afterImg="https://images.unsplash.com/photo-1605980776566-0486c3ac7617?q=80&w=2071&auto=format&fit=crop"
              label="Lace Melt & Style"
            />
            <BeforeAfter 
              beforeImg="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1988&auto=format&fit=crop"
              afterImg="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=2070&auto=format&fit=crop"
              label="Full Glam Makeover"
            />
          </div>
          <div className="reveal text-center mt-20" ref={addToRefs}>
            <Link to="/gallery" className="group text-charcoal font-bold uppercase tracking-[0.3em] text-[10px] flex flex-col items-center gap-4">
              <span>View Entire Portfolio</span>
              <div className="w-12 h-[1px] bg-gold group-hover:w-24 transition-all duration-500"></div>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
           <div className="reveal bg-charcoal rounded-[4rem] p-16 md:p-24 relative overflow-hidden" ref={addToRefs}>
             <div className="absolute top-0 right-0 w-1/3 h-full bg-gold/5 blur-3xl rounded-full"></div>
             <div className="relative z-10 flex flex-col items-center">
               <Camera size={48} className="text-gold/20 mb-8" />
               <h3 className="text-4xl md:text-6xl font-cinzel text-white text-center mb-20 leading-tight">What Our Royalty Says</h3>
               <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                 {TESTIMONIALS.map((t) => (
                   <div key={t.id} className="space-y-8 flex flex-col items-center text-center">
                     <div className="flex text-gold gap-1">
                       {[...Array(t.rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                     </div>
                     <p className="text-gray-300 italic text-xl font-light leading-relaxed">"{t.text}"</p>
                     <div className="pt-4 border-t border-white/10 w-full">
                       <p className="text-white font-cinzel font-bold text-lg">{t.name}</p>
                       <p className="text-gold text-[10px] uppercase tracking-[0.3em] mt-1">{t.location}</p>
                     </div>
                   </div>
                 ))}
               </div>
             </div>
           </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 bg-gold relative overflow-hidden group">
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <div className="container mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12 text-center lg:text-left">
           <div className="space-y-4">
             <h3 className="text-3xl md:text-5xl font-cinzel font-bold text-white leading-tight">
               Your Dream Transformation <br className="hidden md:block" /> Is Just One Message Away.
             </h3>
             <p className="text-white/80 font-medium">Pretoria's premier stylists are ready for you.</p>
           </div>
           <Link 
             to="/booking" 
             className="bg-charcoal text-white px-12 py-5 rounded-full text-xs font-bold uppercase tracking-widest shadow-2xl transform transition-transform hover:scale-110 active:scale-95 flex items-center gap-3"
           >
             Book Reservation <MessageCircle size={20} />
           </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
