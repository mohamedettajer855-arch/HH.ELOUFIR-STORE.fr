
import React from 'react';
import { Play, Calendar, Clock } from 'lucide-react';
import { Article } from '../types';

interface HeroProps {
  article: Article;
}

const Hero: React.FC<HeroProps> = ({ article }) => {
  return (
    <div className="relative h-[85vh] w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-[10s] hover:scale-105"
        style={{ backgroundImage: `url(${article.imageUrl})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-black/40 to-transparent" />
      
      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16 max-w-7xl mx-auto">
        <div className="flex flex-col gap-4 max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="bg-gold text-black text-[10px] font-bold px-2 py-0.5 tracking-tighter uppercase">Premium</span>
            <span className="text-gold text-xs font-bold uppercase tracking-widest">{article.category}</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-serif font-medium leading-[1.1] text-white">
            {article.title}
          </h1>
          
          <p className="text-lg md:text-xl text-white/80 font-light leading-relaxed max-w-2xl">
            {article.subtitle}
          </p>
          
          <div className="flex items-center gap-6 mt-4 text-xs text-white/60 font-semibold tracking-wider uppercase">
            <span className="flex items-center gap-2"><Calendar size={14} /> {article.date}</span>
            <span className="flex items-center gap-2"><Clock size={14} /> {article.readTime}</span>
            <span className="hidden sm:inline">By {article.author}</span>
          </div>
          
          <div className="flex items-center gap-4 mt-8">
            <button className="bg-white text-black px-8 py-4 font-bold flex items-center gap-3 hover:bg-gold transition-colors uppercase text-sm">
              Read Investigation
            </button>
            <button className="group flex items-center gap-4 text-white hover:text-gold transition-colors">
              <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center group-hover:border-gold">
                <Play size={20} fill="currentColor" />
              </div>
              <span className="font-bold uppercase tracking-widest text-sm">Watch Trailer</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
