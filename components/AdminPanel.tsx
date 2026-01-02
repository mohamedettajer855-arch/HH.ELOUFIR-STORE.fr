
import React, { useState, useRef } from 'react';
import { Product, DropVideo, SizeType } from '../types';
import { Language, translations } from '../translations';
import { Save, Plus, Trash2, X, RefreshCw, ChevronLeft, Image as ImageIcon, Lock, ShieldCheck, Pencil, Store, Video, Upload, Eye, Settings, Film, CheckCircle2, XCircle } from 'lucide-react';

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

interface AdminPanelProps {
  lang: Language;
  products: Product[];
  categories: CategoryItem[];
  collections: string[];
  storeInfo: StoreInfo;
  dropVideos: DropVideo[];
  onSaveProducts: (products: Product[]) => void;
  onUpdateTaxonomy: (categories: CategoryItem[], collections: string[], storeInfo?: StoreInfo, videos?: DropVideo[]) => void;
  onUpdatePassword: (newPass: string) => void;
  onExit: () => void;
}

const APPAREL_SIZES = ['S', 'M', 'L', 'XL', 'XXL'];
const SHOE_SIZES = ['39', '40', '41', '42', '43', '44', '45'];

const AdminPanel: React.FC<AdminPanelProps> = ({ 
  lang, 
  products, 
  categories, 
  collections, 
  storeInfo,
  dropVideos,
  onSaveProducts, 
  onUpdateTaxonomy,
  onUpdatePassword, 
  onExit 
}) => {
  const [localProducts, setLocalProducts] = useState<Product[]>([...products]);
  const [localCategories, setLocalCategories] = useState<CategoryItem[]>([...categories]);
  const [localStoreInfo, setLocalStoreInfo] = useState<StoreInfo>({ ...storeInfo });
  const [localVideos, setLocalVideos] = useState<DropVideo[]>([...dropVideos]);
  
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isEditingTaxonomy, setIsEditingTaxonomy] = useState(false);
  const [isEditingVideos, setIsEditingVideos] = useState(false);
  const [newPassInput, setNewPassInput] = useState('');
  
  const [newCatName, setNewCatName] = useState('');
  const [newCatImage, setNewCatImage] = useState('');

  const [newVideoUrl, setNewVideoUrl] = useState('');
  const [newVideoTitle, setNewVideoTitle] = useState('');

  const t = translations[lang];

  const productFileRef = useRef<HTMLInputElement>(null);
  const galleryFileRef = useRef<HTMLInputElement>(null);
  const newCatFileRef = useRef<HTMLInputElement>(null);
  const videoFileRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    price: 0,
    category: localCategories[0]?.name || 'SURVIVAL',
    imageUrl: '',
    images: [],
    isSoldOut: false,
    outOfStockSizes: [],
    colors: ['black'],
    sizeType: 'apparel'
  });

  const handleSave = () => {
    onSaveProducts(localProducts);
    onUpdateTaxonomy(localCategories, [], localStoreInfo, localVideos);
    alert(lang === 'ar' ? "تم حفظ التغييرات بنجاح" : "Command sequence updated successfully.");
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, callback: (base64: string) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => callback(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const toggleSizeStock = (size: string) => {
    const current = formData.outOfStockSizes || [];
    const isCurrentlyOut = current.includes(size);
    const next = isCurrentlyOut 
      ? current.filter(s => s !== size) 
      : [...current, size];
    setFormData({ ...formData, outOfStockSizes: next });
  };

  const handleAddVideo = () => {
    if (!newVideoUrl) return;
    const newVideo: DropVideo = {
      id: Date.now().toString(),
      url: newVideoUrl,
      title: newVideoTitle || 'NEW DROP FEED'
    };
    setLocalVideos([newVideo, ...localVideos]);
    setNewVideoUrl('');
    setNewVideoTitle('');
  };

  const removeVideo = (id: string) => {
    setLocalVideos(localVideos.filter(v => v.id !== id));
  };

  const addGalleryImage = (b64: string) => {
    setFormData(prev => ({
      ...prev,
      images: [...(prev.images || []), b64]
    }));
  };

  const removeGalleryImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: (prev.images || []).filter((_, i) => i !== index)
    }));
  };

  const handleAddProduct = () => {
    const newProduct: Product = {
      id: Date.now().toString(),
      name: formData.name || 'UNNAMED GEAR',
      price: formData.price || 0,
      category: formData.category || localCategories[0]?.name || 'SURVIVAL',
      imageUrl: formData.imageUrl || 'https://images.unsplash.com/photo-1551028719-00167b16eac5',
      images: formData.images || [],
      isSoldOut: formData.isSoldOut || false,
      outOfStockSizes: formData.outOfStockSizes || [],
      colors: ['black'],
      sizeType: formData.sizeType as SizeType || 'apparel'
    };
    setLocalProducts([newProduct, ...localProducts]);
    setIsAdding(false);
    resetForm();
  };

  const handleUpdateProduct = () => {
    if (!editingId) return;
    const updated = localProducts.map(p => p.id === editingId ? { ...p, ...formData as Product } : p);
    setLocalProducts(updated);
    setEditingId(null);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      price: 0,
      category: localCategories[0]?.name || 'SURVIVAL',
      imageUrl: '',
      images: [],
      isSoldOut: false,
      outOfStockSizes: [],
      colors: ['black'],
      sizeType: 'apparel'
    });
  };

  const startEdit = (p: Product) => {
    setEditingId(p.id);
    setFormData({
        ...p,
        outOfStockSizes: p.outOfStockSizes || []
    });
    setIsAdding(false);
  };

  const handleUpdatePass = () => {
    if (newPassInput) {
      onUpdatePassword(newPassInput);
      alert(lang === 'ar' ? 'تم تغيير كلمة المرور' : 'Access code updated.');
      setNewPassInput('');
    }
  };

  const availableSizes = formData.sizeType === 'shoes' ? SHOE_SIZES : APPAREL_SIZES;

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-12 animate-in fade-in duration-500">
      <div className="max-w-6xl mx-auto">
        <header className={`flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
          <div className={lang === 'ar' ? 'text-right' : 'text-left'}>
            <button onClick={onExit} className={`flex items-center gap-2 text-[10px] font-black text-white/40 hover:text-white transition-colors uppercase tracking-widest mb-4 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
              <ChevronLeft size={14} className={lang === 'ar' ? 'rotate-180' : ''} /> {t.admin.backToStore}
            </button>
            <div className={`flex items-center gap-4 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
              <h1 className="elegant-font text-5xl font-black tracking-tighter uppercase text-white">{t.admin.title}</h1>
              <div className="flex gap-2">
                <button onClick={() => setIsEditingTaxonomy(true)} className="p-2 bg-white/10 text-white hover:bg-white hover:text-black transition-all rounded-full" title={t.admin.editTaxonomy}><Pencil size={20} /></button>
                <button onClick={() => setIsEditingVideos(true)} className="p-2 bg-white/10 text-white hover:bg-white hover:text-black transition-all rounded-full" title={t.newDropsTitle}><Film size={20} /></button>
                <button onClick={() => setIsSettingsOpen(true)} className="p-2 bg-white/10 text-white hover:bg-white hover:text-black transition-all rounded-full" title={t.admin.changePassword}><Settings size={20} /></button>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-4">
            <button onClick={() => { resetForm(); setIsAdding(true); }} className="bg-white text-black px-8 py-4 font-black text-[10px] tracking-widest hover:bg-neutral-200 flex items-center gap-2 uppercase"><Plus size={16} /> {t.admin.addProduct}</button>
            <button onClick={handleSave} className="border border-white/40 px-8 py-4 font-black text-[10px] tracking-widest hover:bg-white/20 flex items-center gap-2 uppercase text-white"><Save size={16} /> {t.admin.save}</button>
          </div>
        </header>

        {(isAdding || editingId) && (
          <div className="mb-20 bg-neutral-900/50 border border-white/20 p-8 animate-in slide-in-from-top-4 duration-300">
            <div className={`flex justify-between items-center mb-10 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
              <h2 className="elegant-font text-2xl font-black tracking-widest uppercase text-white">{editingId ? t.admin.editProduct : t.admin.addProduct}</h2>
              <button onClick={() => { setIsAdding(false); setEditingId(null); }} className="text-neutral-500 hover:text-white"><X size={24}/></button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-neutral-500 uppercase tracking-widest">{t.admin.productName}</label>
                  <input className="w-full bg-black border border-white/10 p-4 text-xs font-bold uppercase focus:border-white outline-none text-white" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-neutral-500 uppercase tracking-widest">{t.admin.price}</label>
                    <input type="number" className="w-full bg-black border border-white/10 p-4 text-xs font-bold uppercase focus:border-white outline-none text-white" value={formData.price} onChange={e => setFormData({...formData, price: parseFloat(e.target.value)})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-neutral-500 uppercase tracking-widest">{t.admin.category}</label>
                    <select className="w-full bg-black border border-white/10 p-4 text-xs font-bold uppercase focus:border-white outline-none text-white appearance-none" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                      {localCategories.map(cat => <option key={cat.name} value={cat.name}>{cat.name}</option>)}
                    </select>
                  </div>
                </div>

                <div className="space-y-6 pt-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-neutral-500 uppercase tracking-widest">{t.admin.sizeType}</label>
                    <div className="flex gap-4">
                      <button 
                        onClick={() => setFormData({...formData, sizeType: 'apparel', outOfStockSizes: []})}
                        className={`flex-1 py-4 text-[10px] font-black uppercase border transition-colors ${formData.sizeType === 'apparel' ? 'bg-white text-black border-white' : 'border-white/20 text-white/40 hover:border-white'}`}
                      >
                        {t.admin.apparel}
                      </button>
                      <button 
                        onClick={() => setFormData({...formData, sizeType: 'shoes', outOfStockSizes: []})}
                        className={`flex-1 py-4 text-[10px] font-black uppercase border transition-colors ${formData.sizeType === 'shoes' ? 'bg-white text-black border-white' : 'border-white/20 text-white/40 hover:border-white'}`}
                      >
                        {t.admin.shoes}
                      </button>
                    </div>
                  </div>

                  {/* SIZE STOCK MANAGEMENT UI */}
                  <div className="space-y-4 p-4 bg-black/40 border border-white/5 rounded">
                    <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em]">
                        {lang === 'ar' ? 'التحكم في توفر المقاسات' : 'SIZE AVAILABILITY CONTROL'}
                    </label>
                    <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                        {availableSizes.map(size => {
                            const isOutOfStock = formData.outOfStockSizes?.includes(size);
                            return (
                                <button
                                    key={size}
                                    type="button"
                                    onClick={() => toggleSizeStock(size)}
                                    className={`flex flex-col items-center justify-center py-3 border transition-all duration-300 ${
                                        isOutOfStock 
                                        ? 'bg-red-600/10 border-red-600/40 text-red-500 shadow-[0_0_10px_rgba(220,38,38,0.1)]' 
                                        : 'bg-green-600/10 border-green-600/40 text-green-500'
                                    }`}
                                >
                                    <span className="text-xs font-black">{size}</span>
                                    {isOutOfStock ? <XCircle size={12} className="mt-1" /> : <CheckCircle2 size={12} className="mt-1" />}
                                </button>
                            );
                        })}
                    </div>
                    <p className="text-[8px] font-bold text-neutral-600 uppercase">
                        {lang === 'ar' ? '* المقاسات الحمراء ستظهر كـ SOLD OUT' : '* Red sizes will appear as SOLD OUT'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-neutral-500 uppercase tracking-widest">Main Image / الصورة الرئيسية</label>
                  <div className="flex gap-4">
                    <input className="flex-1 bg-black border border-white/10 p-4 text-[10px] focus:border-white outline-none text-white" value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})} />
                    <button onClick={() => productFileRef.current?.click()} className="bg-neutral-800 p-4 text-white hover:bg-white hover:text-black transition-colors border border-white/10"><Upload size={20} /></button>
                    <input type="file" ref={productFileRef} className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, (b64) => setFormData({...formData, imageUrl: b64}))} />
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] font-black text-neutral-500 uppercase tracking-widest">Gallery Images / صور إضافية</label>
                  <div className="grid grid-cols-4 gap-2 mb-4">
                    {formData.images?.map((img, i) => (
                      <div key={i} className="relative aspect-square border border-white/10 group">
                        <img src={img} className="w-full h-full object-cover" />
                        <button onClick={() => removeGalleryImage(i)} className="absolute top-1 right-1 bg-red-600 p-1 text-white opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 size={12}/></button>
                      </div>
                    ))}
                    <button onClick={() => galleryFileRef.current?.click()} className="aspect-square border border-dashed border-white/20 flex flex-col items-center justify-center hover:border-white hover:bg-white/5 transition-all text-white/40 hover:text-white">
                      <Plus size={20} />
                      <span className="text-[8px] font-black mt-2">ADD IMAGE</span>
                    </button>
                    <input type="file" ref={galleryFileRef} className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, addGalleryImage)} />
                  </div>
                </div>

                <div className="flex gap-4">
                  <button onClick={() => setFormData({...formData, isSoldOut: false})} className={`flex-1 py-4 text-[10px] font-black uppercase border transition-colors ${!formData.isSoldOut ? 'bg-white text-black border-white' : 'border-white/20 text-white/40 hover:border-white'}`}>OVERALL AVAILABLE</button>
                  <button onClick={() => setFormData({...formData, isSoldOut: true})} className={`flex-1 py-4 text-[10px] font-black uppercase border transition-colors ${formData.isSoldOut ? 'bg-red-600 text-white border-red-600' : 'border-white/20 text-white/40 hover:border-red-600'}`}>OVERALL SOLD OUT</button>
                </div>

                <button onClick={editingId ? handleUpdateProduct : handleAddProduct} className="w-full bg-white text-black py-4 font-black text-[10px] tracking-widest uppercase hover:bg-neutral-200 mt-6">{editingId ? 'SAVE CHANGES' : 'ADD PRODUCT'}</button>
              </div>
            </div>
          </div>
        )}
        
        <div className="space-y-2">
          {localProducts.map(p => (
            <div key={p.id} className={`grid grid-cols-4 md:grid-cols-6 gap-4 p-4 bg-neutral-900/30 border border-white/5 items-center hover:bg-neutral-900 transition-colors ${lang === 'ar' ? 'flex-row-reverse text-right' : 'text-left'}`}>
              <div className="flex items-center gap-2">
                <div className="w-10 h-14 bg-neutral-800 border border-white/10 overflow-hidden"><img src={p.imageUrl} className="w-full h-full object-cover" /></div>
                <div className="flex flex-col">
                   <span className="text-[8px] font-black uppercase text-white/30">{p.sizeType}</span>
                </div>
              </div>
              <div className="col-span-2"><h4 className="text-[11px] font-black uppercase tracking-tight text-white">{p.name}</h4></div>
              <div className="hidden md:block text-[10px] font-bold text-neutral-500">{p.category}</div>
              <div className="text-[11px] font-black mono text-white">{p.price.toFixed(2)} DH</div>
              <div className="flex justify-center gap-4">
                <button onClick={() => startEdit(p)} className="text-neutral-600 hover:text-white"><RefreshCw size={14}/></button>
                <button onClick={() => { if(confirm('Delete?')) setLocalProducts(localProducts.filter(lp => lp.id !== p.id)) }} className="text-neutral-600 hover:text-red-500"><Trash2 size={14}/></button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modals for Taxonomy, Videos, and Settings remain the same */}
      {isEditingTaxonomy && (
        <div className="fixed inset-0 z-[500] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-black/98 backdrop-blur-xl" onClick={() => setIsEditingTaxonomy(false)} />
          <div className="relative w-full max-w-2xl bg-black border border-white/20 p-10 shadow-2xl overflow-y-auto max-h-[90vh]">
            <button onClick={() => setIsEditingTaxonomy(false)} className="absolute top-6 right-6 text-white/40 hover:text-white"><X size={24}/></button>
            <div className="space-y-12">
               <div className="text-center"><Store size={40} className="mx-auto text-white mb-4" /><h3 className="elegant-font text-xl font-black text-white uppercase">{t.admin.editTaxonomy}</h3></div>
               <div className="space-y-6">
                 {localCategories.map((cat, idx) => (
                   <div key={idx} className="flex items-center gap-4 bg-neutral-900/50 border border-white/5 p-4">
                      <div className="w-12 h-12 border border-white/10 shrink-0"><img src={cat.image} className="w-full h-full object-cover" /></div>
                      <input className="flex-1 bg-transparent border-b border-white/10 py-2 text-xs font-black uppercase outline-none focus:border-white text-white" value={cat.name} onChange={(e) => {
                        const next = [...localCategories];
                        next[idx].name = e.target.value.toUpperCase();
                        setLocalCategories(next);
                      }} />
                      <button onClick={() => setLocalCategories(localCategories.filter((_, i) => i !== idx))} className="text-neutral-600 hover:text-red-500"><Trash2 size={16}/></button>
                   </div>
                 ))}
                 <div className="p-4 bg-white/5 border border-dashed border-white/10 space-y-4">
                    <h5 className="text-[9px] font-black text-white/40 uppercase">{t.admin.categoryName}</h5>
                    <input placeholder="CATEGORY NAME..." className="w-full bg-black border border-white/10 p-3 text-[10px] font-bold text-white uppercase" value={newCatName} onChange={e => setNewCatName(e.target.value)} />
                    <div className="flex gap-2">
                       <input placeholder="IMAGE URL..." className="flex-1 bg-black border border-white/10 p-3 text-[10px] font-bold text-white" value={newCatImage} onChange={e => setNewCatImage(e.target.value)} />
                       <button onClick={() => newCatFileRef.current?.click()} className="bg-neutral-800 p-3 text-white"><Upload size={16}/></button>
                       <input type="file" ref={newCatFileRef} className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, setNewCatImage)} />
                    </div>
                    <button onClick={() => { if(newCatName) { setLocalCategories([...localCategories, {name: newCatName.toUpperCase(), image: newCatImage}]); setNewCatName(''); setNewCatImage(''); } }} className="w-full bg-white text-black py-2 font-black text-[10px] uppercase">CONFIRM CATEGORY</button>
                 </div>
               </div>
               <button onClick={() => setIsEditingTaxonomy(false)} className="w-full bg-white text-black py-4 font-black text-[10px] tracking-widest uppercase">CLOSE CONFIGURATION</button>
            </div>
          </div>
        </div>
      )}

      {isEditingVideos && (
        <div className="fixed inset-0 z-[500] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-black/98 backdrop-blur-xl" onClick={() => setIsEditingVideos(false)} />
          <div className="relative w-full max-w-2xl bg-black border border-white/20 p-10 shadow-2xl overflow-y-auto max-h-[90vh]">
            <button onClick={() => setIsEditingVideos(false)} className="absolute top-6 right-6 text-white/40 hover:text-white"><X size={24}/></button>
            <div className="space-y-12">
               <div className="text-center"><Film size={40} className="mx-auto text-white mb-4" /><h3 className="elegant-font text-xl font-black text-white uppercase">{t.newDropsTitle}</h3></div>
               <div className="space-y-4 p-6 bg-white/5 border border-white/10">
                  <h5 className="text-[10px] font-black text-white/40 uppercase tracking-widest">{t.addVideo}</h5>
                  <input placeholder={t.videoTitle} className="w-full bg-black border border-white/10 p-4 text-[11px] font-bold text-white uppercase" value={newVideoTitle} onChange={e => setNewVideoTitle(e.target.value)} />
                  <div className="flex gap-2">
                    <input placeholder={t.videoUrl} className="flex-1 bg-black border border-white/10 p-4 text-[11px] font-bold text-white" value={newVideoUrl} onChange={e => setNewVideoUrl(e.target.value)} />
                    <button onClick={() => videoFileRef.current?.click()} className="bg-neutral-800 p-4 text-white hover:bg-white hover:text-black transition-colors border border-white/10" title={t.uploadFile}><Upload size={20}/></button>
                    <input type="file" ref={videoFileRef} className="hidden" accept="video/*" onChange={(e) => handleFileUpload(e, setNewVideoUrl)} />
                  </div>
                  <button onClick={handleAddVideo} className="w-full bg-white text-black py-4 font-black text-[10px] uppercase tracking-[0.3em]">{t.addVideo}</button>
               </div>
               <div className="space-y-4">
                  <h5 className="text-[10px] font-black text-white/40 uppercase tracking-widest">ACTIVE FEED / الفيديوهات الحالية</h5>
                  <div className="grid grid-cols-1 gap-2">
                    {localVideos.map((vid) => (
                      <div key={vid.id} className="flex items-center justify-between bg-neutral-900 p-4 border border-white/5">
                        <div className="flex items-center gap-4">
                           <div className="w-12 h-12 bg-black flex items-center justify-center border border-white/10"><Video size={16}/></div>
                           <div>
                              <p className="text-[11px] font-black uppercase text-white">{vid.title}</p>
                              <p className="text-[8px] font-bold text-neutral-500 truncate max-w-[200px]">{vid.url}</p>
                           </div>
                        </div>
                        <button onClick={() => removeVideo(vid.id)} className="text-neutral-600 hover:text-red-500"><Trash2 size={16}/></button>
                      </div>
                    ))}
                  </div>
               </div>
               <button onClick={() => setIsEditingVideos(false)} className="w-full bg-white text-black py-4 font-black text-[10px] tracking-widest uppercase">CONFIRM FEED</button>
            </div>
          </div>
        </div>
      )}

      {isSettingsOpen && (
        <div className="fixed inset-0 z-[500] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-black/98 backdrop-blur-xl" onClick={() => setIsSettingsOpen(false)} />
          <div className="relative w-full max-w-md bg-black border border-white/20 p-10 shadow-2xl">
            <button onClick={() => setIsSettingsOpen(false)} className="absolute top-6 right-6 text-white/40 hover:text-white"><X size={24}/></button>
            <div className="space-y-12">
               <div className="text-center"><Lock size={40} className="mx-auto text-white mb-4" /><h3 className="elegant-font text-xl font-black text-white uppercase">{t.admin.changePassword}</h3></div>
               <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-neutral-500 uppercase tracking-widest">{t.admin.newPassword}</label>
                    <input type="text" className="w-full bg-neutral-900 border border-white/10 p-4 text-xs font-bold uppercase focus:border-white outline-none text-white" value={newPassInput} onChange={e => setNewPassInput(e.target.value)} />
                  </div>
                  <button onClick={handleUpdatePass} className="w-full bg-white text-black py-4 font-black text-[10px] tracking-widest uppercase hover:bg-neutral-200">UPDATE ACCESS CODE</button>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
