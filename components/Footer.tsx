
import React from 'react';
import { Instagram, Lock, MapPin, Phone, Clock, Truck, ShieldCheck } from 'lucide-react';
import { Language, translations } from '../translations';
import { INSTAGRAM_URL } from '../constants';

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

interface FooterProps {
  lang: Language;
  categories: CategoryItem[];
  storeInfo: StoreInfo;
  onCategorySelect: (cat: string) => void;
  onAdmin?: () => void;
}

const Footer: React.FC<FooterProps> = ({ lang, categories, storeInfo, onCategorySelect, onAdmin }) => {
  const t = translations[lang];

  return (
    <footer className="bg-black border-t border-white/10 pt-32 pb-16 px-6">
      <div className={`max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-24 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
        {/* Brand & Socials */}
        <div className="col-span-1 md:col-span-1 space-y-10">
          <div className="flex flex-col gap-8">
            <div className={lang === 'ar' ? 'text-right' : 'text-left'}>
              <span className="elegant-font text-3xl font-black text-white uppercase tracking-[0.2em]">ELOUFIR STORE</span>
              <p className="text-[9px] font-black text-white/40 mt-2 uppercase tracking-widest">{storeInfo.badge || t.store.badge}</p>
            </div>
            <div className={`flex gap-8 ${lang === 'ar' ? 'justify-end' : 'justify-start'}`}>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors">
                <Instagram size={22} />
              </a>
            </div>
          </div>
        </div>

        {/* Boutique Intel (Location & Contact) */}
        <div className="space-y-10">
          <h4 className="text-[10px] font-black tracking-[0.5em] text-white/30 mb-10 uppercase">{lang === 'ar' ? 'معلومات المتجر' : 'BOUTIQUE INTEL'}</h4>
          <ul className="space-y-8">
            <li className="flex items-start">
              <a 
                href={storeInfo.locationLink} 
                target="_blank" 
                rel="noopener noreferrer"
                className={`flex items-start gap-4 group transition-colors ${lang === 'ar' ? 'flex-row-reverse text-right' : 'text-left'}`}
              >
                <MapPin size={18} className="text-white/60 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                <div>
                  <p className="text-xs font-black text-white uppercase tracking-wider mb-1 group-hover:text-white transition-colors">LOCATION</p>
                  <p className="text-[11px] font-bold text-neutral-500 group-hover:text-white transition-colors">{storeInfo.location}</p>
                </div>
              </a>
            </li>
            <li className={`flex items-start gap-4 ${lang === 'ar' ? 'flex-row-reverse text-right' : 'text-left'}`}>
              <Phone size={18} className="text-white/60 shrink-0 mt-1" />
              <div>
                <p className="text-xs font-black text-white uppercase tracking-wider mb-1">CONTACT</p>
                <a href={`tel:${storeInfo.whatsapp || '0674089432'}`} className="text-[11px] font-bold text-neutral-400 hover:text-white transition-colors">{storeInfo.contact}</a>
              </div>
            </li>
          </ul>
        </div>

        {/* Logistics & Opening */}
        <div className="space-y-10">
          <h4 className="text-[10px] font-black tracking-[0.5em] text-white/30 mb-10 uppercase">{lang === 'ar' ? 'الخدمات' : 'LOGISTICS'}</h4>
          <ul className="space-y-8">
            <li className={`flex items-start gap-4 ${lang === 'ar' ? 'flex-row-reverse text-right' : 'text-left'}`}>
              <Truck size={18} className="text-white/60 shrink-0 mt-1" />
              <div>
                <p className="text-xs font-black text-white uppercase tracking-wider mb-1">DELIVERY</p>
                <p className="text-[11px] font-bold text-neutral-400">{storeInfo.delivery}</p>
              </div>
            </li>
            <li className={`flex items-start gap-4 ${lang === 'ar' ? 'flex-row-reverse text-right' : 'text-left'}`}>
              <Clock size={18} className="text-white/60 shrink-0 mt-1" />
              <div>
                <p className="text-xs font-black text-white uppercase tracking-wider mb-1">OPENING HOURS</p>
                <p className="text-[11px] font-bold text-neutral-400">{storeInfo.hours}</p>
              </div>
            </li>
            <li className={`flex items-start gap-4 ${lang === 'ar' ? 'flex-row-reverse text-right' : 'text-left'}`}>
              <ShieldCheck size={18} className="text-white/60 shrink-0 mt-1" />
              <div>
                <p className="text-xs font-black text-white uppercase tracking-wider mb-1">SECURE PAYMENTS</p>
                <p className="text-[11px] font-bold text-neutral-400 uppercase tracking-widest">{storeInfo.paymentMethods?.replace(/,/g, ' / ') || 'Digital Checkout'}</p>
              </div>
            </li>
          </ul>
        </div>

        {/* Categories Dynamic */}
        <div>
          <h4 className="text-[10px] font-black tracking-[0.5em] text-white/30 mb-10 uppercase">{t.footer.shop}</h4>
          <ul className="space-y-6 text-xs font-black tracking-widest text-white/80">
            {categories.slice(0, 5).map(cat => (
              <li key={cat.name} onClick={() => onCategorySelect(cat.name)} className="hover:text-white cursor-pointer uppercase transition-colors">
                {cat.name}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto mt-32 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-6">
          <p className="text-[10px] font-black tracking-[0.2em] text-white/20 uppercase">
            {lang === 'ar' ? '© 2024 متجر الوفير جميع الحقوق محفوظة.' : '© 2024 ELOUFIR STORE. ALL RIGHTS RESERVED.'}
          </p>
          <button 
            onClick={onAdmin}
            className="flex items-center gap-3 text-[9px] font-black text-white/20 hover:text-white transition-all uppercase tracking-[0.4em]"
          >
            <Lock size={12} /> {t.footer.admin}
          </button>
        </div>
        <div className="flex gap-10 text-[10px] font-black tracking-widest text-white/20 uppercase">
          <span className="hover:text-white cursor-pointer transition-colors">Legal notice</span>
          <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
