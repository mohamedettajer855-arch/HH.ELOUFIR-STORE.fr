
import React, { useState } from 'react';
import { X, Ruler, Info, ShieldCheck, Truck, ChevronLeft, ChevronRight } from 'lucide-react';
import { Product } from '../types';
import { Language, translations } from '../translations';

interface ProductModalProps {
  product: Product;
  lang: Language;
  onClose: () => void;
  onAddToCart: (product: Product, size: string) => void;
}

const APPAREL_SIZES = ['S', 'M', 'L', 'XL', 'XXL'];
const SHOE_SIZES = ['39', '40', '41', '42', '43', '44', '45'];

const ProductModal: React.FC<ProductModalProps> = ({ product, lang, onClose, onAddToCart }) => {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const t = translations[lang];

  const allImages = [product.imageUrl, ...(product.images || [])];
  const sizeOptions = product.sizeType === 'shoes' ? SHOE_SIZES : APPAREL_SIZES;

  const handleAddToCart = () => {
    if (selectedSize) {
      onAddToCart(product, selectedSize);
      onClose();
    }
  };

  const nextImg = () => setActiveImgIndex((prev) => (prev + 1) % allImages.length);
  const prevImg = () => setActiveImgIndex((prev) => (prev - 1 + allImages.length) % allImages.length);

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-0 md:p-8">
      <div className="absolute inset-0 bg-black/98 backdrop-blur-3xl" onClick={onClose} />
      
      <div className="relative w-full max-w-[1400px] bg-black border-y md:border border-white/10 overflow-hidden animate-in fade-in zoom-in-95 duration-500 flex flex-col md:flex-row h-full md:max-h-[95vh] shadow-2xl">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-50 text-white hover:rotate-90 transition-transform duration-300 bg-black/50 p-2 rounded-full border border-white/10"
        >
          <X size={24} />
        </button>

        {/* Image Section */}
        <div className="md:w-[60%] h-[50vh] md:h-full relative bg-neutral-950 overflow-hidden group flex flex-col">
          <div className="flex-1 relative overflow-hidden">
            <img 
              src={allImages[activeImgIndex]} 
              alt={product.name}
              className="w-full h-full object-cover transition-all duration-700 ease-in-out"
            />
            
            {allImages.length > 1 && (
              <div className="absolute inset-0 flex items-center justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <button onClick={(e) => { e.stopPropagation(); prevImg(); }} className="p-3 bg-black/50 text-white rounded-full hover:bg-white hover:text-black transition-all pointer-events-auto">
                  <ChevronLeft size={24} />
                </button>
                <button onClick={(e) => { e.stopPropagation(); nextImg(); }} className="p-3 bg-black/50 text-white rounded-full hover:bg-white hover:text-black transition-all pointer-events-auto">
                  <ChevronRight size={24} />
                </button>
              </div>
            )}

            {product.isSoldOut && (
              <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
                <span className="text-4xl font-black tracking-[0.5em] uppercase border-y border-red-600/40 py-4 px-12 text-red-600 drop-shadow-[0_0_15px_rgba(220,38,38,0.5)]">
                  {t.soldOut}
                </span>
              </div>
            )}
          </div>

          {allImages.length > 1 && (
            <div className="p-4 flex gap-2 overflow-x-auto no-scrollbar bg-black/50 border-t border-white/5">
              {allImages.map((img, idx) => (
                <button 
                  key={idx} 
                  onClick={() => setActiveImgIndex(idx)}
                  className={`w-16 h-20 shrink-0 border transition-all ${activeImgIndex === idx ? 'border-white opacity-100 scale-105' : 'border-white/10 opacity-40 hover:opacity-100'}`}
                >
                  <img src={img} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Content Section */}
        <div className={`md:w-[40%] p-8 md:p-12 overflow-y-auto flex flex-col bg-black ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
          <div className="mb-12">
            <div className={`flex items-center gap-3 mb-6 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
               <span className="bg-white text-black text-[8px] font-black px-2 py-0.5 tracking-widest uppercase">DROP 001</span>
               <span className="text-[10px] font-black text-white/40 tracking-[0.4em] uppercase">{product.category}</span>
            </div>
            <h2 className="elegant-font text-3xl md:text-5xl font-black tracking-tighter mb-4 uppercase leading-none text-white">
              {product.name}
            </h2>
            <p className="text-3xl font-black mono text-white">{product.price.toFixed(2)} DH</p>
          </div>

          <div className="space-y-12">
            {!product.isSoldOut && (
              <div className="space-y-6">
                <div className={`flex justify-between items-end border-b border-white/10 pb-3 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <h4 className="text-[10px] font-black tracking-[0.3em] text-neutral-400 uppercase">
                    {product.sizeType === 'shoes' ? t.shoeSize : t.apparelSize}
                  </h4>
                  <button onClick={() => setShowSizeGuide(!showSizeGuide)} className="flex items-center gap-2 text-[10px] font-black text-white/60 hover:text-white transition-colors uppercase tracking-widest">
                    <Ruler size={14} /> {t.sizeGuide}
                  </button>
                </div>

                <div className={`grid ${product.sizeType === 'shoes' ? 'grid-cols-4' : 'grid-cols-5'} gap-2 ${lang === 'ar' ? 'dir-rtl' : ''}`}>
                  {sizeOptions.map(size => {
                    const isOutOfStock = product.outOfStockSizes?.includes(size);
                    return (
                      <button
                        key={size}
                        disabled={isOutOfStock}
                        onClick={() => setSelectedSize(size)}
                        className={`h-14 border font-black text-xs transition-all duration-300 relative ${
                          selectedSize === size 
                            ? 'bg-white text-black border-white' 
                            : isOutOfStock
                              ? 'bg-neutral-900 text-neutral-600 border-neutral-800 cursor-not-allowed opacity-50'
                              : 'bg-transparent text-white/40 border-white/20 hover:border-white'
                        }`}
                      >
                        {size}
                        {isOutOfStock && <div className="absolute inset-0 flex items-center justify-center"><div className="w-full h-px bg-neutral-600 rotate-45" /></div>}
                      </button>
                    );
                  })}
                </div>

                {showSizeGuide && (
                  <div className="bg-white/5 border border-white/10 p-6 animate-in slide-in-from-top-2 duration-300">
                    <p className="text-[10px] text-white/40 font-bold uppercase mb-4">
                      {product.sizeType === 'shoes' 
                        ? (lang === 'ar' ? 'استخدم مقاسك الأوروبي المعتاد.' : 'Use your standard European shoe size.')
                        : (lang === 'ar' ? 'جدول مقاسات الملابس التكتيكية.' : 'Tactical apparel measurement chart.')}
                    </p>
                    <div className="grid grid-cols-3 gap-8 text-center">
                      <div className="space-y-2"><span className="text-[8px] font-black text-white/40 tracking-[0.2em] uppercase">{t.measurements.chest}</span><p className="font-bold text-xs mono text-white">54-62 CM</p></div>
                      <div className="space-y-2"><span className="text-[8px] font-black text-white/40 tracking-[0.2em] uppercase">{t.measurements.length}</span><p className="font-bold text-xs mono text-white">72-80 CM</p></div>
                      <div className="space-y-2"><span className="text-[8px] font-black text-white/40 tracking-[0.2em] uppercase">{t.measurements.sleeve}</span><p className="font-bold text-xs mono text-white">24-28 CM</p></div>
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="space-y-8 pt-8 border-t border-white/10">
              <div className={`flex items-start gap-4 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
                <Truck size={20} className="text-white/60 shrink-0" />
                <div className={lang === 'ar' ? 'text-right' : 'text-left'}>
                   <h5 className="text-[10px] font-black tracking-widest uppercase mb-1 text-white">FREE WORLDWIDE SHIPPING</h5>
                   <p className="text-[9px] text-neutral-500 font-bold uppercase">Express delivery for all elite drops.</p>
                </div>
              </div>
              <div className={`flex items-start gap-4 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
                <ShieldCheck size={20} className="text-white/60 shrink-0" />
                <div className={lang === 'ar' ? 'text-right' : 'text-left'}>
                   <h5 className="text-[10px] font-black tracking-widest uppercase mb-1 text-white">TACTICAL EXCELLENCE</h5>
                   <p className="text-[9px] text-neutral-500 font-bold uppercase">Reinforced materials & high-performance lifestyle engineering.</p>
                </div>
              </div>
            </div>

            <div className="mt-auto pt-10">
              {!product.isSoldOut ? (
                <button 
                  onClick={handleAddToCart}
                  disabled={!selectedSize}
                  className="w-full bg-white text-black py-6 font-black text-xs tracking-[0.5em] hover:bg-neutral-200 transition-all duration-300 disabled:opacity-20 disabled:cursor-not-allowed uppercase shadow-xl active:scale-[0.98]"
                >
                  {t.addToEquipment} {selectedSize && `[${selectedSize}]`}
                </button>
              ) : (
                <div className="w-full border border-red-600/20 text-red-600 py-6 text-center font-black text-xs tracking-[0.5em] uppercase">OUT OF SECTOR</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
