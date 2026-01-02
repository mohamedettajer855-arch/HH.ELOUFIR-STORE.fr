
import React from 'react';
import { Plus, Eye } from 'lucide-react';
import { Product } from '../types';
import { Language, translations } from '../translations';

interface ProductCardProps {
  product: Product;
  lang: Language;
  onAddToCart?: (product: Product) => void;
  onClick?: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, lang, onAddToCart, onClick }) => {
  const t = translations[lang];

  return (
    <div 
      className="group relative cursor-pointer"
      onClick={() => onClick?.(product)}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-neutral-900 border border-white/5 group-hover:border-white/20 transition-all duration-500">
        <img 
          src={product.imageUrl} 
          alt={product.name}
          className={`w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 ${product.isSoldOut ? 'grayscale opacity-30' : ''}`}
        />
        
        {product.isSoldOut && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
            <span className="bg-red-600 text-white px-6 py-2 text-xs font-black tracking-widest uppercase shadow-lg">
              {t.soldOut}
            </span>
          </div>
        )}

        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 duration-500">
          <div className="bg-white text-black px-6 py-4 rounded-none flex items-center gap-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 shadow-xl">
             <Eye size={18} />
             <span className="text-[10px] font-black tracking-widest uppercase">{lang === 'ar' ? 'عرض التفاصيل' : 'VIEW DETAILS'}</span>
          </div>
        </div>

        <div className={`absolute bottom-4 ${lang === 'ar' ? 'left-4' : 'right-4'} translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all z-10 duration-500`}>
          {!product.isSoldOut && (
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart?.(product);
              }}
              className="bg-white text-black p-3 hover:bg-neutral-200 shadow-xl transition-all"
            >
              <Plus size={20} />
            </button>
          )}
        </div>
      </div>

      <div className={`mt-5 flex justify-between items-start px-1 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
        <div className={lang === 'ar' ? 'text-right' : 'text-left'}>
          <h3 className="text-xs font-black tracking-widest leading-tight uppercase group-hover:text-white transition-colors">{product.name}</h3>
          <div className={`flex gap-1 mt-2 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
            {product.colors.map(color => (
              <div 
                key={color} 
                className={`w-3 h-3 rounded-full border border-white/20 ${color === 'black' ? 'bg-black' : color === 'white' ? 'bg-white' : 'bg-neutral-500'}`}
              />
            ))}
          </div>
        </div>
        <p className="text-sm font-black mono whitespace-nowrap text-white">{product.price.toFixed(2)} DH</p>
      </div>
    </div>
  );
};

export default ProductCard;
