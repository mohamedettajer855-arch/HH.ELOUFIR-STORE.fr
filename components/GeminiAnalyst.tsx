
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Loader2, ExternalLink, Shield } from 'lucide-react';
import { askAnalyst } from '../services/geminiService';
import { AnalystResponse } from '../types';
import { Language, translations } from '../translations';

interface GeminiAnalystProps {
  lang: Language;
}

const GeminiAnalyst: React.FC<GeminiAnalystProps> = ({ lang }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [history, setHistory] = useState<{ type: 'user' | 'ai'; content: string; sources?: AnalystResponse['sources'] }[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const t = translations[lang];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [history]);

  const handleSend = async () => {
    if (!query.trim()) return;
    const userMsg = query;
    setQuery('');
    setHistory(prev => [...prev, { type: 'user', content: userMsg }]);
    setIsLoading(true);
    const langName = { en: 'English', ar: 'Arabic', fr: 'French', la: 'Latin' }[lang];
    const result = await askAnalyst(`(As OMRTA Tactical Assistant, reply in ${langName}) ${userMsg}`);
    setHistory(prev => [...prev, { type: 'ai', content: result.text, sources: result.sources }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-[#D4AF37] text-black w-16 h-16 rounded-none flex items-center justify-center shadow-[0_10px_30px_rgba(212,175,55,0.3)] transition-all hover:-translate-y-2 active:scale-95 group relative"
        >
          <div className="absolute -top-1 -left-1 bg-black text-[8px] font-black text-[#D4AF37] px-2 py-1 border border-[#D4AF37]/30 uppercase tracking-tighter">
            {t.intel}
          </div>
          <MessageSquare size={28} />
        </button>
      )}

      {isOpen && (
        <div className="bg-[#0a0a0a] w-[95vw] md:w-[450px] h-[650px] border border-[#D4AF37]/30 shadow-[0_20px_60px_rgba(0,0,0,1)] flex flex-col overflow-hidden animate-in slide-in-from-bottom-8 duration-500">
          <div className="bg-[#D4AF37] p-6 flex items-center justify-between shadow-lg">
            <div className="flex items-center gap-4">
              <Shield size={20} className="text-black" />
              <div>
                <h4 className="text-[12px] font-black uppercase tracking-[0.2em] text-black">{t.aiTitle}</h4>
                <p className="text-[9px] text-black/60 font-black uppercase">{t.aiStatus}</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-black hover:rotate-90 transition-transform duration-300">
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-8 space-y-8 bg-[#050505] scroll-smooth">
            {history.length === 0 && (
              <div className="text-center mt-20 space-y-8 px-6">
                <div className="flex justify-center"><Shield size={48} className="text-[#D4AF37]/20" /></div>
                <p className="text-xs text-[#D4AF37]/40 font-black uppercase tracking-[0.3em] leading-loose">
                  {lang === 'ar' ? 'اسأل المحلل عن المقاسات أو الإصدارات الحصرية.' : 
                   lang === 'fr' ? 'Interrogez Intel sur les tailles ou les drops exclusifs.' :
                   'Query Tactical Assistant for sizing or exclusive drop intel.'}
                </p>
              </div>
            )}
            
            {history.map((msg, i) => (
              <div key={i} className={`flex flex-col ${msg.type === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`max-w-[85%] p-5 text-[11px] font-bold leading-relaxed tracking-tight ${lang === 'ar' ? 'text-right' : 'text-left'} ${
                  msg.type === 'user' ? 'bg-neutral-900 text-white border-r-2 border-[#D4AF37]' : 'bg-white text-black shadow-lg border-l-2 border-[#D4AF37]'
                }`}>
                  {msg.content}
                  
                  {/* Render grounding sources if present, as required when using googleSearch tool */}
                  {msg.sources && msg.sources.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-black/10 space-y-2">
                      <p className="text-[8px] font-black text-black/40 uppercase tracking-widest">Sources:</p>
                      {msg.sources.map((source, idx) => (
                        <a 
                          key={idx} 
                          href={source.uri} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-[9px] text-blue-600 hover:underline font-bold"
                        >
                          <ExternalLink size={10} />
                          <span className="truncate">{source.title}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex items-center gap-3 text-[#D4AF37]">
                <Loader2 className="animate-spin" size={14} />
                <span className="text-[9px] uppercase font-black tracking-[0.2em]">DECRYPTING INTEL...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-6 bg-black border-t border-[#D4AF37]/10">
            <div className="relative flex items-center">
              <input 
                type="text" autoFocus placeholder={t.aiPlaceholder}
                className={`w-full bg-[#0a0a0a] border border-[#D4AF37]/20 py-5 px-6 text-[11px] font-black tracking-widest focus:outline-none focus:border-[#D4AF37] transition-all text-white ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                value={query} onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              />
              <button 
                onClick={handleSend} disabled={!query.trim() || isLoading}
                className="absolute right-6 text-[#D4AF37] hover:text-white disabled:opacity-30 transition-colors"
              >
                <Send size={22} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GeminiAnalyst;
