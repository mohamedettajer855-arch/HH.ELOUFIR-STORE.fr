
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import AdminPanel from './components/AdminPanel';
import Footer from './components/Footer';
import GeminiAnalyst from './components/GeminiAnalyst';
import { PRODUCTS as INITIAL_PRODUCTS, CATEGORIES as INITIAL_CATEGORIES, COLLECTIONS as INITIAL_COLLECTIONS, INSTAGRAM_URL } from './constants';
import { Package, MessageSquare, ShieldCheck, Smartphone, ArrowLeft, ArrowRight, Trash2, Lock, X, Play } from 'lucide-react';
import { translations, Language } from './translations';
import { Product, DropVideo } from './types';

interface CartItem extends Product {
  selectedSize?: string;
}

interface CategoryItem {
  name: string;
  image: string;
}

interface StoreInfo {
  location: string;
  locationLink: string;
  contact: string;
  delivery: string;
  badge: string;
  hours: string;
  whatsapp: string;
  paymentMethods: string;
}

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartView, setIsCartView] = useState(false);
  const [isAdminView, setIsAdminView] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authInput, setAuthInput] = useState('');
  const [authError, setAuthError] = useState(false);
  const [selectedProductForDetails, setSelectedProductForDetails] = useState<Product | null>(null);
  
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<CategoryItem[]>(INITIAL_CATEGORIES);
  const [collections, setCollections] = useState<string[]>(INITIAL_COLLECTIONS);
  const [adminPassword, setAdminPassword] = useState('ELOUFIR_CMD');
  const [newDropVideos, setNewDropVideos] = useState<DropVideo[]>([]);

  const [storeInfo, setStoreInfo] = useState<StoreInfo>({
    location: "📍 𝐌𝐚𝐫𝐫𝐚𝐤𝐞𝐜𝐡-𝐋𝐦𝐡𝐚𝐦𝐢𝐝-𝐋𝐛𝐨𝐠𝐡𝐚𝐳",
    locationLink: "https://www.instagram.com/reel/DHOFL_Ytfoe/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    contact: "☎️: 𝐂𝐨نتاكت 📞: 𝟎𝟔.𝟕𝟒.𝟎𝟖.𝟗𝟒.𝟑𝟐📱",
    delivery: "🚚 𝒍𝒊𝒗𝒓𝒂𝒊𝒔𝒐𝒏 𝒑𝒂𝒓𝒕𝒐𝒖𝒕 𝒂𝒖 𝑴𝒂𝒓𝒐𝒄 📦🇲🇦",
    badge: "🥇: 𝑳𝑼𝑿𝑼𝒀 𝑪𝑳𝑶𝑻 ClothES 𝑺𝑻𝑶𝐑𝐄:🇹🇷/🇨🇳",
    hours: "⏱️: ouvert 12:00-23:00h ⏰",
    whatsapp: "212674089432",
    paymentMethods: "paypal,applepay,visa,mastercard,stripe"
  });

  useEffect(() => {
    // Load Inventory
    const savedInventory = localStorage.getItem('eloufir_inventory');
    if (savedInventory) {
      try {
        setProducts(JSON.parse(savedInventory));
      } catch (e) {
        setProducts(INITIAL_PRODUCTS);
      }
    } else {
      setProducts(INITIAL_PRODUCTS);
    }

    // Load Password
    const savedPass = localStorage.getItem('eloufir_admin_code');
    if (savedPass) {
      setAdminPassword(savedPass);
    }

    // Load Categories
    const savedCategories = localStorage.getItem('eloufir_categories');
    if (savedCategories) {
      try {
        setCategories(JSON.parse(savedCategories));
      } catch (e) {
        setCategories(INITIAL_CATEGORIES);
      }
    }

    // Load Drop Videos
    const savedVideos = localStorage.getItem('eloufir_drop_videos');
    if (savedVideos) {
      try {
        setNewDropVideos(JSON.parse(savedVideos));
      } catch (e) {
        setNewDropVideos([]);
      }
    }

    // Load Store Info
    const savedStoreInfo = localStorage.getItem('eloufir_store_info');
    if (savedStoreInfo) {
      try {
        setStoreInfo(JSON.parse(savedStoreInfo));
      } catch (e) {}
    }
  }, []);

  const saveProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    localStorage.setItem('eloufir_inventory', JSON.stringify(newProducts));
  };

  const updateTaxonomy = (newCategories: CategoryItem[], newCollections: string[], newStoreInfo?: StoreInfo, newVideos?: DropVideo[]) => {
    setCategories(newCategories);
    setCollections(newCollections);
    localStorage.setItem('eloufir_categories', JSON.stringify(newCategories));
    localStorage.setItem('eloufir_collections', JSON.stringify(newCollections));
    
    if (newStoreInfo) {
      setStoreInfo(newStoreInfo);
      localStorage.setItem('eloufir_store_info', JSON.stringify(newStoreInfo));
    }
    
    if (newVideos) {
      setNewDropVideos(newVideos);
      localStorage.setItem('eloufir_drop_videos', JSON.stringify(newVideos));
    }
  };

  const updateAdminPassword = (newPass: string) => {
    setAdminPassword(newPass);
    localStorage.setItem('eloufir_admin_code', newPass);
  };

  const t = translations[lang];

  useEffect(() => {
    document.documentElement.dir = t.dir;
    document.documentElement.lang = lang;
    window.scrollTo(0, 0);
  }, [lang, t.dir, selectedCategory, isCartView, isAdminView]);

  const toggleLang = () => {
    const langs: Language[] = ['en', 'ar', 'fr', 'la'];
    const currentIndex = langs.indexOf(lang);
    const nextIndex = (currentIndex + 1) % langs.length;
    setLang(langs[nextIndex]);
  };

  const addToCart = (product: Product, size?: string) => {
    setCartItems(prev => [...prev, { ...product, selectedSize: size }]);
  };

  const removeFromCart = (index: number) => {
    setCartItems(prev => prev.filter((_, i) => i !== index));
  };

  const cartTotal = cartItems.reduce((sum, item) => sum + item.price, 0);

  const handleCategorySelect = (catName: string) => {
    setSelectedCategory(catName);
    setSearchTerm('');
    setIsCartView(false);
    setIsAdminView(false);
    setSelectedProductForDetails(null);
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    if (term) {
      setIsCartView(false);
      setIsAdminView(false);
      setSelectedProductForDetails(null);
    }
  };

  const openHome = () => {
    setSelectedCategory(null);
    setSearchTerm('');
    setIsCartView(false);
    setIsAdminView(false);
    setSelectedProductForDetails(null);
  };

  const openCart = () => {
    setIsCartView(true);
    setSelectedCategory(null);
    setSearchTerm('');
    setIsAdminView(false);
    setSelectedProductForDetails(null);
  };

  const openAdminAuth = () => {
    setIsAuthModalOpen(true);
    setAuthInput('');
    setAuthError(false);
  };

  const handleVerifyAuth = () => {
    if (authInput === adminPassword) {
      setIsAdminView(true);
      setIsAuthModalOpen(false);
      setIsCartView(false);
      setSelectedCategory(null);
    } else {
      setAuthError(true);
    }
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    const phoneNumber = storeInfo.whatsapp || "212674089432";
    let message = "";
    if (lang === 'ar') {
      message = "مرحباً متجر الوفير، أود إتمام طلب المنتجات التالية:\n\n";
      cartItems.forEach((item, index) => {
        message += `${index + 1}. ${item.name} (${item.selectedSize || 'N/A'}) - ${item.price.toFixed(2)} DH\n`;
      });
      message += `\nالمجموع الكلي: ${cartTotal.toFixed(2)} DH\n\nيرجى تأكيد الطلب وتزويدي بتفاصيل الدفع والشحن.`;
    } else {
      message = "Hello Eloufir store, I would like to order the following items:\n\n";
      cartItems.forEach((item, index) => {
        message += `${index + 1}. ${item.name} (${item.selectedSize || 'N/A'}) - ${item.price.toFixed(2)} DH\n`;
      });
      message += `\nTOTAL: ${cartTotal.toFixed(2)} DH\n\nPlease confirm my order and provide shipping details.`;
    }
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory 
      ? p.category.toUpperCase().includes(selectedCategory.toUpperCase()) || selectedCategory.toUpperCase().includes(p.category.toUpperCase())
      : true;
    const matchesSearch = searchTerm
      ? p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.category.toLowerCase().includes(searchTerm.toLowerCase())
      : true;
    return matchesCategory && matchesSearch;
  });

  if (isAdminView) {
    return (
      <AdminPanel 
        lang={lang} 
        products={products} 
        categories={categories}
        collections={collections}
        storeInfo={storeInfo}
        dropVideos={newDropVideos}
        onSaveProducts={saveProducts} 
        onUpdateTaxonomy={updateTaxonomy}
        onUpdatePassword={updateAdminPassword}
        onExit={openHome} 
      />
    );
  }

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black font-sans">
      <Navbar 
        lang={lang} 
        toggleLang={toggleLang} 
        categories={categories}
        collections={collections}
        onSelectCategory={handleCategorySelect} 
        onSearch={handleSearch}
        onHome={openHome} 
        onCartOpen={openCart}
        cartCount={cartItems.length}
      />
      
      <main className="pt-[100px]">
        {isCartView ? (
          <section className="py-12 px-6 max-w-[1000px] mx-auto animate-in fade-in duration-500">
            <div className={`flex items-center gap-4 mb-16 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
               <button 
                  onClick={openHome}
                  className={`flex items-center gap-2 text-[10px] font-black tracking-widest text-white/40 hover:text-white transition-colors ${lang === 'ar' ? 'flex-row-reverse' : ''}`}
                >
                  {lang === 'ar' ? <ArrowRight size={14} /> : <ArrowLeft size={14} />}
                  {t.backToHome}
                </button>
                <div className="h-px flex-1 bg-white/10" />
            </div>

            <h1 className="elegant-font text-6xl font-black tracking-tighter uppercase mb-12 text-center text-white">
              {t.cart.title}
            </h1>

            {cartItems.length > 0 ? (
              <div className="space-y-2">
                {cartItems.map((item, idx) => (
                  <div key={`${item.id}-${idx}`} className={`bg-neutral-900/50 border border-white/5 p-6 flex items-center justify-between group ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <div className={`flex items-center gap-6 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <img src={item.imageUrl} className="w-20 h-24 object-cover brightness-90 grayscale-[0.5] group-hover:grayscale-0 transition-all" />
                      <div className={lang === 'ar' ? 'text-right' : 'text-left'}>
                        <h4 className="text-sm font-black tracking-widest uppercase">{item.name}</h4>
                        <div className="flex gap-4 mt-2">
                          <p className="text-[10px] font-bold text-white/40 uppercase">{item.category}</p>
                          {item.selectedSize && <p className="text-[10px] font-black text-black uppercase bg-white px-2">SIZE: {item.selectedSize}</p>}
                        </div>
                      </div>
                    </div>
                    <div className={`flex items-center gap-8 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <span className="font-black mono text-white">{item.price.toFixed(2)} DH</span>
                      <button onClick={() => removeFromCart(idx)} className="text-neutral-600 hover:text-red-500 transition-colors">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
                <div className="mt-12 pt-8 border-t border-white/10">
                  <div className={`flex justify-between items-center mb-10 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <span className="text-xs font-black tracking-[0.4em] text-white/40 uppercase">{t.cart.total}</span>
                    <span className="text-5xl font-black mono tracking-tighter text-white">{cartTotal.toFixed(2)} DH</span>
                  </div>
                  <button onClick={handleCheckout} className="w-full bg-white text-black py-6 font-black text-xs tracking-[0.3em] hover:bg-neutral-200 transition-all uppercase shadow-2xl">
                    {t.cart.checkout}
                  </button>
                </div>
              </div>
            ) : (
              <div className="py-40 text-center border border-white/5 bg-neutral-950">
                <p className="text-xs font-black tracking-[0.5em] text-white/20 uppercase">{t.cart.empty}</p>
              </div>
            )}
          </section>
        ) : (!selectedCategory && !searchTerm) ? (
          <>
            {/* LOGO SECTION */}
            <section className="w-full bg-black py-20 flex flex-col items-center justify-center animate-in fade-in duration-[2000ms] border-b border-white/5">
              <div className="max-w-[800px] w-full px-6 flex flex-col items-center">
                 <div className="text-center space-y-4">
                    <span className="elegant-font text-6xl md:text-9xl font-black tracking-[0.5em] text-white">ELOUFIR</span>
                    <div className="h-px w-full bg-white/20 my-4" />
                    <span className="elegant-font text-2xl md:text-4xl font-black tracking-[1em] text-white/40">STORE</span>
                 </div>
              </div>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-3 gap-1 px-1">
              {categories.slice(0, 3).map((cat, i) => (
                <div key={i} className="relative h-[600px] overflow-hidden group cursor-pointer" onClick={() => handleCategorySelect(cat.name)}>
                  <img src={cat.image} className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110 grayscale-[0.3] group-hover:grayscale-0" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent group-hover:bg-black/40 transition-all" />
                  <div className={`absolute bottom-12 ${lang === 'ar' ? 'right-12 text-right' : 'left-12 text-left'}`}>
                    <h2 className="elegant-font text-5xl font-black tracking-tighter mb-4 uppercase text-white group-hover:text-white/80 transition-colors">{cat.name}</h2>
                    <button className="border-b-2 border-white/40 pb-1 text-[10px] font-black tracking-[0.3em] hover:text-white transition-all uppercase text-white/60">
                      {t.shopNow}
                    </button>
                  </div>
                </div>
              ))}
            </section>

            {newDropVideos.length > 0 && (
              <section className="py-24 px-1 bg-black overflow-hidden">
                <div className={`max-w-[1400px] mx-auto px-6 mb-12 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                  <p className="text-[10px] font-black tracking-[0.4em] text-white/40 mb-3 uppercase">SURVEILLANCE FEED</p>
                  <h2 className="elegant-font text-5xl font-black tracking-tighter uppercase text-white">{t.newDropsTitle}</h2>
                </div>
                <div className="flex gap-4 overflow-x-auto pb-8 snap-x no-scrollbar px-6">
                  {newDropVideos.map((video) => (
                    <div key={video.id} className="min-w-[300px] md:min-w-[450px] aspect-[9/16] bg-neutral-900 border border-white/5 relative group snap-center overflow-hidden">
                      {video.url.includes('instagram.com') ? (
                        <iframe 
                          src={`${video.url.split('?')[0]}embed`} 
                          className="w-full h-full border-0 transition-transform duration-700 group-hover:scale-105" 
                          allowFullScreen
                        ></iframe>
                      ) : (
                        <video 
                          src={video.url} 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                          loop muted playsInline
                          onMouseEnter={(e) => {
                            e.currentTarget.currentTime = 0;
                            e.currentTarget.play();
                          }}
                          onMouseLeave={(e) => e.currentTarget.pause()}
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none group-hover:bg-black/20 transition-all" />
                      <div className={`absolute bottom-8 left-8 right-8 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                        <h4 className="text-xs font-black tracking-widest text-white uppercase mb-2">{video.title}</h4>
                        <div className="flex items-center gap-2 text-[8px] font-bold text-white/40 tracking-[0.3em]">
                          <Play size={10} fill="currentColor" /> PREVIEW MODE
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section className="grid grid-cols-1 md:grid-cols-2 gap-1 px-1 mt-1">
              {categories.slice(3).map((cat, i) => (
                <div key={i} className="relative h-[450px] overflow-hidden group cursor-pointer" onClick={() => handleCategorySelect(cat.name)}>
                  <img src={cat.image} className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110 grayscale-[0.3] group-hover:grayscale-0" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent group-hover:bg-black/50 transition-all" />
                  <div className={`absolute bottom-12 ${lang === 'ar' ? 'right-12 text-right' : 'left-12 text-left'}`}>
                    <h2 className="elegant-font text-4xl font-black tracking-tighter mb-4 uppercase text-white group-hover:text-white/80 transition-colors">{cat.name}</h2>
                    <button className="border-b-2 border-white/40 pb-1 text-[10px] font-black tracking-[0.3em] uppercase text-white/60 hover:text-white transition-all">
                      {t.explore}
                    </button>
                  </div>
                </div>
              ))}
            </section>

            <section className="py-32 px-6 max-w-[1400px] mx-auto">
              <div className="flex justify-between items-end mb-20">
                <div className={lang === 'ar' ? 'text-right' : 'text-left'}>
                  <p className="text-[10px] font-black tracking-[0.4em] text-white/20 mb-3 uppercase">DROP SECTOR 001</p>
                  <h2 className="elegant-font text-6xl font-black tracking-tighter uppercase text-white">ELOUFIR ORIGIN</h2>
                </div>
                <button onClick={() => setSelectedCategory('SURVIVAL')} className="text-[10px] font-black border border-white/20 px-10 py-4 hover:bg-white hover:text-black transition-all uppercase text-white">
                  {t.viewAllDrops}
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-20">
                {products.map(product => (
                  <ProductCard key={product.id} product={product} lang={lang} onAddToCart={addToCart} onClick={setSelectedProductForDetails} />
                ))}
              </div>
            </section>
          </>
        ) : (
          <section className="py-12 px-6 max-w-[1400px] mx-auto animate-in fade-in duration-500">
            <div className={`flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-8 ${lang === 'ar' ? 'md:flex-row-reverse' : ''}`}>
              <div>
                <button onClick={openHome} className={`flex items-center gap-2 text-[10px] font-black tracking-widest text-white/20 hover:text-white mb-6 transition-colors ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
                  {lang === 'ar' ? <ArrowRight size={14} /> : <ArrowLeft size={14} />}
                  {t.backToHome}
                </button>
                <h1 className="elegant-font text-7xl font-black tracking-tighter uppercase text-white">
                  {searchTerm ? `"${searchTerm}"` : selectedCategory}
                </h1>
                <p className={`text-[10px] font-black text-neutral-500 mt-4 tracking-[0.3em] ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                  {t.resultsFor} <span className="text-white">{filteredProducts.length}</span> ITEMS
                </p>
              </div>
            </div>
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-20">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} lang={lang} onAddToCart={addToCart} onClick={setSelectedProductForDetails} />
                ))}
              </div>
            ) : (
              <div className="py-48 text-center border border-white/5 bg-neutral-950">
                <p className="text-xs font-black tracking-[0.5em] text-neutral-600 uppercase">NO INTEL ON THIS SECTOR.</p>
              </div>
            )}
          </section>
        )}

        <section className="border-y border-white/10 py-24 bg-black mt-32">
          <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16">
            <div className="flex flex-col items-center text-center space-y-6 group">
              <Package size={36} strokeWidth={1} className="text-white/60 group-hover:scale-110 transition-transform" />
              <div className="space-y-2">
                <h4 className="font-black text-sm tracking-widest uppercase text-white">{t.trust.tracking}</h4>
                <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-tighter">{t.trust.trackingSub}</p>
              </div>
            </div>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center text-center space-y-6 group cursor-pointer hover:text-white transition-colors">
              <MessageSquare size={36} strokeWidth={1} className="text-white/60 group-hover:scale-110 transition-transform" />
              <div className="space-y-2">
                <h4 className="font-black text-sm tracking-widest uppercase text-white">{t.trust.questions}</h4>
                <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-tighter">{t.trust.questionsSub}</p>
              </div>
            </a>
            <div className="flex flex-col items-center text-center space-y-6 group">
              <ShieldCheck size={36} strokeWidth={1} className="text-white/60 group-hover:scale-110 transition-transform" />
              <div className="space-y-2">
                <h4 className="font-black text-sm tracking-widest uppercase text-white">{t.trust.secure}</h4>
                <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-tighter">{t.trust.secureSub}</p>
              </div>
            </div>
            <a href={`https://wa.me/${storeInfo.whatsapp || '212674089432'}`} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center text-center space-y-6 group hover:text-white transition-colors">
              <Smartphone size={36} strokeWidth={1} className="text-white/60 group-hover:scale-110 transition-transform" />
              <div className="space-y-2">
                <h4 className="font-black text-sm tracking-widest uppercase text-white">{lang === 'ar' ? 'تواصل معنا' : 'WHATSAPP US'}</h4>
                <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-tighter">{storeInfo.whatsapp || '06.74.08.94.32'}</p>
              </div>
            </a>
          </div>
        </section>
      </main>

      <GeminiAnalyst lang={lang} />
      <Footer lang={lang} categories={categories} storeInfo={storeInfo} onCategorySelect={handleCategorySelect} onAdmin={openAdminAuth} />

      {isAuthModalOpen && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-black/98 backdrop-blur-2xl" onClick={() => setIsAuthModalOpen(false)} />
          <div className="relative w-full max-w-md bg-black border border-white/20 p-12 animate-in zoom-in-95 duration-300 shadow-2xl">
            <button onClick={() => setIsAuthModalOpen(false)} className="absolute top-8 right-8 text-white/20 hover:text-white"><X size={24} /></button>
            <div className="flex flex-col items-center text-center space-y-10">
              <div className="w-20 h-20 rounded-full border border-white/10 flex items-center justify-center mb-4"><Lock size={32} className="text-white/60" /></div>
              <div className="space-y-3">
                <h2 className="elegant-font text-2xl font-black tracking-widest uppercase text-white">{t.admin.auth.title}</h2>
                <p className="text-[10px] font-black text-white/20 tracking-[0.4em] uppercase leading-relaxed">AUTHORIZATION LEVEL 4 REQUIRED</p>
              </div>
              <div className="w-full space-y-6">
                <input 
                  type="password" autoFocus placeholder={t.admin.auth.placeholder}
                  className={`w-full bg-neutral-950 border ${authError ? 'border-red-500' : 'border-white/10'} p-5 text-center mono text-sm tracking-[0.8em] focus:outline-none focus:border-white transition-all text-white`}
                  value={authInput} onChange={(e) => { setAuthInput(e.target.value); setAuthError(false); }}
                  onKeyDown={(e) => e.key === 'Enter' && handleVerifyAuth()}
                />
                {authError && <p className="text-[10px] font-black text-red-500 tracking-widest uppercase">{t.admin.auth.error}</p>}
                <button onClick={handleVerifyAuth} className="w-full bg-white text-black py-5 font-black text-[12px] tracking-[0.4em] hover:bg-neutral-200 uppercase transition-all shadow-xl">{t.admin.auth.verify}</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedProductForDetails && <ProductModal product={selectedProductForDetails} lang={lang} onClose={() => setSelectedProductForDetails(null)} onAddToCart={addToCart} />}
    </div>
  );
};

export default App;
