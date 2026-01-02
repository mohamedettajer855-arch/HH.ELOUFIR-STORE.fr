
import React from 'react';
import { Lock } from 'lucide-react';
import { Article } from '../types';

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, featured = false }) => {
  return (
    <div className={`group cursor-pointer flex flex-col gap-4 ${featured ? 'md:flex-row md:gap-8' : ''}`}>
      <div className={`relative overflow-hidden aspect-video ${featured ? 'md:w-1/2' : 'w-full'}`}>
        <img 
          src={article.imageUrl} 
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {article.isPremium && (
          <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm p-2 rounded-full text-gold">
            <Lock size={16} />
          </div>
        )}
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
      </div>
      
      <div className={`flex flex-col gap-2 ${featured ? 'md:w-1/2 justify-center' : ''}`}>
        <span className="text-gold text-[10px] font-bold uppercase tracking-[0.2em]">
          {article.category}
        </span>
        <h3 className={`${featured ? 'text-4xl' : 'text-2xl'} font-serif group-hover:text-gold transition-colors leading-tight`}>
          {article.title}
        </h3>
        <p className="text-sm text-white/60 line-clamp-2 leading-relaxed">
          {article.summary}
        </p>
        <div className="flex items-center gap-4 mt-2 text-[10px] text-white/40 font-bold uppercase tracking-widest">
          <span>{article.author}</span>
          <span>•</span>
          <span>{article.readTime}</span>
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;
