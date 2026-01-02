
import React, { useState, useRef, useEffect } from 'react';
import { Menu, Search as SearchIcon, ShoppingCart, X, ChevronRight, Globe } from 'lucide-react';
import { translations, Language } from '../translations';

interface CategoryItem {
  name: string;
  image: string;
}

interface NavbarProps {
  lang: Language;
  toggleLang: () => void;
  categories: CategoryItem[];
  collections: string[];
  onSelectCategory: (cat: string) => void;
  onSearch: (term: string) => void;
  onHome: () => void;
  onCartOpen: () => void;
  cartCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ 
  lang, 
  toggleLang, 
  categories,
  collections,
  onSelectCategory, 
  onSearch, 
  onHome, 
  onCartOpen, 
  cartCount 
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);
  const t = translations[lang];

  const handleMenuClick = (cat: string) => {
    onSelectCategory(cat);
    setIsMenuOpen(false);
    setIsSearchOpen(false);
  };

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
    if (!isSearchOpen) {
      setTimeout(() => searchRef.current?.focus(), 100);
    } else {
      setSearchInput('');
      onSearch('');
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchInput(val);
    onSearch(val);
  };

  return (
    <>
      <div className="bg-white text-black text-[10px] font-black py-2 text-center tracking-[0.2em] w-full z-[60] fixed top-0 uppercase">
        {t.promo}
      </div>
      
      <nav className="fixed top-[32px] left-0 right-0 z-50 bg-black border-b border-white/10 px-6 py-2 h-[80px] flex items-center">
        <div className="max-w-[1400px] mx-auto w-full grid grid-cols-3 items-center">
          <div className="flex items-center gap-4 justify-start">
            <button onClick={() => setIsMenuOpen(true)} className="hover:text-white transition-colors shrink-0">
              <Menu size={24} />
            </button>
            <div className={`relative flex items-center transition-all duration-500 overflow-hidden ${isSearchOpen ? 'w-full max-w-[250px]' : 'w-10'}`}>
              <button onClick={toggleSearch} className="hover:text-white transition-colors absolute left-0 z-10 p-2">
                {isSearchOpen ? <X size={20} /> : <SearchIcon size={20} />}
              </button>
              <input 
                ref={searchRef}
                type="text"
                placeholder={lang === 'ar' ? 'بحث...' : 'SEARCH...'}
                className={`bg-black border border-white/20 py-2 pl-10 pr-4 text-[10px] font-black tracking-widest focus:outline-none focus:border-white transition-all w-full text-white ${isSearchOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                value={searchInput}
                onChange={handleSearchChange}
              />
            </div>
          </div>

          <div className="flex justify-center">
            <button onClick={onHome} className="hover:opacity-80 transition-opacity flex items-center justify-center py-2">
              <span className="elegant-font text-2xl md:text-3xl font-black text-white uppercase tracking-[0.3em]">
                ELOUFIR STORE
              </span>
            </button>
          </div>

          <div className="flex items-center gap-4 justify-end">
            <button 
              onClick={toggleLang}
              className="flex items-center gap-2 text-[10px] font-bold border border-white/30 px-2 py-1 hover:bg-white hover:text-black transition-all text-white shrink-0"
            >
              <Globe size={14} /> {lang.toUpperCase()}
            </button>
            <button onClick={onCartOpen} className="relative hover:text-white transition-colors text-white shrink-0">
              <ShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-white text-black text-[8px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="fixed inset-0 z-[100] flex">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={() => setIsMenuOpen(false)} />
          <div className="relative w-full max-w-sm bg-black border-r border-white/10 h-full overflow-y-auto animate-in slide-in-from-left duration-300">
            <div className="p-8 space-y-12">
              <div className="flex justify-between items-center">
                <span className="elegant-font text-xl font-black tracking-widest uppercase text-white">ELOUFIR STORE</span>
                <button onClick={() => setIsMenuOpen(false)} className="text-white"><X size={24} /></button>
              </div>

              <div className={`space-y-8 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                <div>
                  <h4 className="text-[10px] text-white/40 font-bold tracking-widest mb-4 uppercase">{t.categories}</h4>
                  <ul className="space-y-4 text-lg font-bold">
                    {categories.map(cat => (
                      <li 
                        key={cat.name} 
                        onClick={() => handleMenuClick(cat.name)}
                        className={`flex justify-between items-center group cursor-pointer hover:text-white transition-colors ${lang === 'ar' ? 'flex-row-reverse' : ''}`}
                      >
                        <span className="uppercase">{cat.name}</span> 
                        <ChevronRight size={16} className={`text-neutral-600 transition-transform ${lang === 'ar' ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8 border-t border-white/10 space-y-4 text-[10px] font-bold text-neutral-500">
                  <h4 className="text-white/20 mb-2 uppercase">{t.quickLinks}</h4>
                  <p className="hover:text-white cursor-pointer uppercase">FAQ</p>
                  <p className="hover:text-white cursor-pointer uppercase">LEGAL NOTICE</p>
                  <p className="hover:text-white cursor-pointer uppercase">PRIVACY POLICY</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
