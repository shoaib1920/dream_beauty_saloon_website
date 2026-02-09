
import React from 'react';
import { BLOG_POSTS } from '../constants';
import { ArrowRight, Clock, User } from 'lucide-react';

const Blog: React.FC = () => {
  return (
    <div className="bg-white min-h-screen pt-40 pb-32">
      <div className="container mx-auto px-6">
        <header className="text-center mb-24 space-y-4">
          <span className="text-xs font-bold text-gold uppercase tracking-[0.5em]">The Journal</span>
          <h1 className="text-6xl md:text-8xl font-cinzel font-bold text-charcoal leading-tight">Beauty Wisdom</h1>
          <p className="text-gray-400 max-w-2xl mx-auto italic">Expert tips, latest trends, and local style from Sunnyside's finest.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {BLOG_POSTS.map(post => (
            <article key={post.id} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-[2.5rem] aspect-video mb-8 shadow-xl">
                <img 
                  src={post.imageUrl} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                />
                <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-gold">
                  {post.category}
                </div>
              </div>
              <div className="px-2 space-y-4">
                <div className="flex items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                  <div className="flex items-center gap-2"><Clock size={12} /> {post.date}</div>
                  <div className="flex items-center gap-2"><User size={12} /> By Dream Team</div>
                </div>
                <h3 className="text-2xl font-cinzel font-bold text-charcoal group-hover:text-gold transition-colors leading-tight">
                  {post.title}
                </h3>
                <p className="text-gray-500 font-light leading-relaxed line-clamp-2">
                  {post.excerpt}
                </p>
                <div className="pt-4">
                  <button className="flex items-center gap-2 text-gold font-bold uppercase tracking-widest text-[10px] group-hover:gap-4 transition-all">
                    Read Article <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-32 p-16 bg-gray-50 rounded-[4rem] text-center space-y-8 relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-gold/5 blur-3xl rounded-full"></div>
          <h3 className="text-3xl font-cinzel font-bold">Stay Inspired</h3>
          <p className="text-gray-500 max-w-xl mx-auto italic">Join our community for weekly beauty hacks and exclusive Sunnyside discounts sent straight to your inbox.</p>
          <div className="max-w-md mx-auto flex gap-4">
            <input 
              type="email" 
              placeholder="Your Email" 
              className="flex-grow bg-white border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-gold/50 transition-all"
            />
            <button className="bg-charcoal text-white px-8 py-4 rounded-2xl font-bold hover:bg-gold transition-colors">
              Join
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
