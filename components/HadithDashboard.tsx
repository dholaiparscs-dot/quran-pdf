
import React, { useState } from 'react';
import { SAMPLE_HADITHS } from '../constants';
import { Hadith } from '../types';

interface HadithDashboardProps {
  onClose: () => void;
}

const HadithDashboard: React.FC<HadithDashboardProps> = ({ onClose }) => {
  const categories = ["সব", "ঈমান", "আখলাক", "পবিত্রতা", "নামাজ", "রোজা"];
  const [activeCategory, setActiveCategory] = useState("সব");

  const filteredHadiths = activeCategory === "সব" 
    ? SAMPLE_HADITHS 
    : SAMPLE_HADITHS.filter(h => h.category === activeCategory);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      
      {/* Modal Content */}
      <div className="relative bg-[#f8f5f0] w-full max-w-4xl max-h-[90vh] rounded-3xl overflow-hidden shadow-2xl flex flex-col animate-in fade-in zoom-in duration-300">
        
        {/* Modal Header */}
        <div className="bg-emerald-900 p-6 text-white flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-lg">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/></svg>
            </div>
            <div>
              <h2 className="text-xl font-bold">বিশুদ্ধ হাদিস ভাণ্ডার</h2>
              <p className="text-xs text-emerald-300">সহিহ বুখারী ও মুসলিম শরীফ থেকে সংকলিত</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        {/* Categories Sidebar/Top */}
        <div className="p-4 bg-emerald-50 flex gap-2 overflow-x-auto border-b border-emerald-100 no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${activeCategory === cat ? 'bg-emerald-600 text-white shadow-md' : 'bg-white text-emerald-800 hover:bg-emerald-100'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Hadith List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-white">
          {filteredHadiths.map(hadith => (
            <div key={hadith.id} className="relative p-6 rounded-2xl bg-[#fdfaf5] border border-emerald-50 group hover:border-emerald-200 transition-all">
              <div className="absolute top-4 right-6 text-[10px] font-bold text-emerald-500 bg-emerald-50 px-2 py-1 rounded uppercase tracking-widest">
                {hadith.collection}
              </div>
              
              <div className="mb-4">
                <span className="inline-block px-2 py-1 bg-amber-100 text-amber-800 text-[10px] font-bold rounded mb-2 uppercase">
                  বিষয়: {hadith.category}
                </span>
                <p className="text-lg text-emerald-950 font-medium leading-relaxed italic">
                  "{hadith.text}"
                </p>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-emerald-50">
                <div className="text-xs">
                  <span className="text-gray-400 font-bold uppercase mr-2">বর্ণনায়:</span>
                  <span className="text-emerald-800 font-bold">{hadith.narrator}</span>
                </div>
                <div className="text-xs font-bold text-emerald-600">
                  {hadith.reference}
                </div>
              </div>

              {/* Islamic Decor Element */}
              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-10 transition-opacity">
                 <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/></svg>
              </div>
            </div>
          ))}

          {filteredHadiths.length === 0 && (
            <div className="text-center py-20">
              <div className="text-emerald-200 text-6xl mb-4">📿</div>
              <h3 className="text-emerald-900 font-bold">এই ক্যাটাগরিতে কোনো হাদিস পাওয়া যায়নি</h3>
              <p className="text-gray-400 text-sm">অন্য ক্যাটাগরি ট্রাই করুন।</p>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-emerald-50 border-t border-emerald-100 flex justify-center">
          <button 
            onClick={onClose}
            className="bg-emerald-800 text-white px-8 py-2 rounded-xl text-sm font-bold shadow-sm hover:bg-emerald-900 transition-colors"
          >
            বন্ধ করুন
          </button>
        </div>

      </div>
    </div>
  );
};

export default HadithDashboard;
