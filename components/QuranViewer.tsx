
import React, { useState, useEffect, useRef } from 'react';

interface QuranViewerProps {
  currentPage: number;
  onPageChange: (page: number) => void;
  isEyeProtection: boolean;
}

/**
 * SERVERS LIST
 * Reordered to make the Saudi Official Mirror (highest quality) the default primary server.
 */
const SERVERS = [
  { id: 'saudi_ksu', name: 'সার্ভার ১ (Saudi Official - HQ)', getUrl: (p: number) => `https://quran.ksu.edu.sa/png_big/${p}.png` },
  { id: 'jsdelivr_hadi', name: 'সার্ভার ২ (Global CDN 1)', getUrl: (p: number) => `https://cdn.jsdelivr.net/gh/habibhadi/quran-images-15-lines/pages/page_${p}.png` },
  { id: 'jsdelivr_itc', name: 'সার্ভার ৩ (Global CDN 2)', getUrl: (p: number) => `https://cdn.jsdelivr.net/gh/itctech/quran-images-15-lines/images/${p}.png` },
  { id: 'quran_hd', name: 'সার্ভার ৪ (Quran.com HD)', getUrl: (p: number) => `https://android.quran.com/data/quran/png/width_1260/page${p.toString().padStart(3, '0')}.png` },
  { id: 'searchtruth', name: 'সার্ভার ৫ (SearchTruth)', getUrl: (p: number) => `https://www.searchtruth.org/quran/images2/page_${p}.png` },
  { id: 'everyayah', name: 'সার্ভার ৬ (EveryAyah)', getUrl: (p: number) => `https://everyayah.com/data/quranpngs/${p}.png` },
  { id: 'jsdelivr_taha', name: 'সার্ভার ৭ (Cloud Proxy)', getUrl: (p: number) => `https://cdn.jsdelivr.net/gh/mohammed-taha/quran-images/15-lines/604/${p}.png` },
  { id: 'almushaf', name: 'সার্ভার ৮ (Al-Mushaf)', getUrl: (p: number) => `https://al-mushaf.com/images/pages/page${p.toString().padStart(3, '0')}.png` },
  { id: 'onlinequran', name: 'সার্ভার ৯ (Online Quran)', getUrl: (p: number) => `https://www.onlinequran.org/images/quran_images/${p}.png` },
  { id: 'itc_direct', name: 'সার্ভার ১০ (Backup Direct)', getUrl: (p: number) => `https://raw.githubusercontent.com/itctech/quran-images-15-lines/master/images/${p}.png` },
  { id: 'github_hadi', name: 'সার্ভার ১১ (GitHub Original)', getUrl: (p: number) => `https://raw.githubusercontent.com/habibhadi/quran-images-15-lines/master/pages/page_${p}.png` },
  { id: 'global_quran', name: 'সার্ভার ১২ (Global Archive)', getUrl: (p: number) => `https://raw.githubusercontent.com/GlobalQuran/quran-images/master/images/15-lines/604/${p}.png` }
];

const QuranViewer: React.FC<QuranViewerProps> = ({ currentPage, onPageChange, isEyeProtection }) => {
  const [activeServerIndex, setActiveServerIndex] = useState(0);
  const [imageUrl, setImageUrl] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [zoom, setZoom] = useState(100);
  
  const timeoutRef = useRef<any>(null);

  useEffect(() => {
    // Keep the current successful server instead of resetting to index 0 every page change
    // This provides a much smoother experience once a working server is found.
    loadImage(activeServerIndex);
  }, [currentPage]);

  const loadImage = (serverIdx: number) => {
    setIsLoading(true);
    setHasError(false);
    // Use the URL from our server list
    const url = SERVERS[serverIdx].getUrl(currentPage);
    setImageUrl(url);

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      if (isLoading) {
        handleImageError();
      }
    }, 8000);
  };

  const handleImageError = () => {
    const nextIdx = activeServerIndex + 1;
    if (nextIdx < SERVERS.length) {
      setActiveServerIndex(nextIdx);
      loadImage(nextIdx);
    } else {
      setIsLoading(false);
      setHasError(true);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    }
  };

  const switchServerManually = (idx: number) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveServerIndex(idx);
    loadImage(idx);
  };

  return (
    <div className={`flex flex-col items-center bg-white p-3 md:p-8 rounded-3xl quran-shadow border-4 transition-all ${isEyeProtection ? 'border-[#d4c5a9]' : 'border-emerald-100'}`}>
      
      {/* Top Header Controls */}
      <div className="w-full flex flex-wrap justify-between items-center gap-3 mb-6 border-b border-gray-100 pb-4">
        <div className="flex items-center gap-2">
          {/* Top Back Button (Standard RTL sense) */}
          <button onClick={() => onPageChange(currentPage + 1)} className="w-9 h-9 flex items-center justify-center bg-emerald-50 text-emerald-800 rounded-full hover:bg-emerald-200">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/></svg>
          </button>
          
          <div className="flex flex-col items-center px-5 py-1 bg-emerald-900 text-white rounded-xl">
            <span className="text-[9px] font-bold text-emerald-300 uppercase">পৃষ্ঠা</span>
            <input 
              type="number" 
              value={currentPage}
              onChange={(e) => {
                const val = parseInt(e.target.value);
                if (val >= 1 && val <= 604) onPageChange(val);
              }}
              className="bg-transparent border-none text-center font-bold text-lg w-12 focus:ring-0 outline-none"
            />
          </div>

          <button onClick={() => onPageChange(currentPage - 1)} className="w-9 h-9 flex items-center justify-center bg-emerald-50 text-emerald-800 rounded-full hover:bg-emerald-200">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
            <div className="flex flex-col items-end">
                <span className="text-[8px] font-extrabold text-emerald-600 uppercase mb-1">ইমেজ সোর্স</span>
                <select 
                    value={activeServerIndex}
                    onChange={(e) => switchServerManually(parseInt(e.target.value))}
                    className="text-[10px] font-bold bg-emerald-50 border-2 border-emerald-500 rounded-lg px-2 py-1 outline-none text-emerald-900"
                >
                    {SERVERS.map((s, idx) => (
                        <option key={s.id} value={idx}>{s.name}</option>
                    ))}
                </select>
            </div>

            <div className="flex items-center gap-1 bg-gray-50 p-1 rounded-xl">
                <button onClick={() => setZoom(Math.max(50, zoom - 10))} className="p-1.5 text-gray-400 hover:text-emerald-600">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4"/></svg>
                </button>
                <button onClick={() => setZoom(Math.min(200, zoom + 10))} className="p-1.5 text-gray-400 hover:text-emerald-600">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/></svg>
                </button>
            </div>
        </div>
      </div>

      {/* Main Page Display with Side Navigation Buttons */}
      <div className="relative w-full group bg-[#fafafa] rounded-2xl border-8 border-[#ede9df] shadow-inner min-h-[700px] flex justify-center scroll-smooth no-scrollbar overflow-hidden">
        
        {/* Left Side Button (Prev Page -1) - Swapped for User Experience */}
        <button 
          onClick={() => onPageChange(currentPage - 1)}
          className="absolute left-0 top-0 bottom-0 w-20 md:w-32 z-30 flex items-center justify-start pl-6 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-r from-emerald-900/10 to-transparent text-emerald-900 hover:text-emerald-600 cursor-pointer"
          title="আগের পৃষ্ঠা"
        >
          <div className="bg-white/80 backdrop-blur-md p-3 rounded-full shadow-xl border border-white/50 transform hover:scale-110 transition-transform">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 19l-7-7 7-7"/></svg>
          </div>
        </button>

        {/* Right Side Button (Next Page +1) - Swapped for User Experience */}
        <button 
          onClick={() => onPageChange(currentPage + 1)}
          className="absolute right-0 top-0 bottom-0 w-20 md:w-32 z-30 flex items-center justify-end pr-6 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-l from-emerald-900/10 to-transparent text-emerald-900 hover:text-emerald-600 cursor-pointer"
          title="পরবর্তী পৃষ্ঠা"
        >
          <div className="bg-white/80 backdrop-blur-md p-3 rounded-full shadow-xl border border-white/50 transform hover:scale-110 transition-transform">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7"/></svg>
          </div>
        </button>

        {isLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/95 z-40 text-center p-8">
            <div className="relative mb-6">
              <div className="w-16 h-16 border-4 border-emerald-50 rounded-full"></div>
              <div className="absolute top-0 w-16 h-16 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
            <h3 className="text-lg font-bold text-emerald-950">পৃষ্ঠা লোড হচ্ছে...</h3>
            <p className="text-[10px] text-gray-400 mt-2 font-bold uppercase tracking-widest">{SERVERS[activeServerIndex].name}</p>
          </div>
        )}

        {hasError ? (
          <div className="flex flex-col items-center justify-center p-10 text-center bg-white z-20">
            <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-4xl mb-6">!</div>
            <h3 className="text-red-700 font-black text-xl mb-4">লোড করা সম্ভব হয়নি</h3>
            <p className="text-xs text-gray-500 mb-6 max-w-xs">দয়া করে অন্য সার্ভার চেষ্টা করুন বা আপনার ইন্টারনেট কানেকশন চেক করুন।</p>
            <button onClick={() => switchServerManually(0)} className="px-8 py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-100">আবার চেষ্টা করুন</button>
          </div>
        ) : (
          <div className="flex justify-center transition-all duration-300" style={{ width: `${zoom}%` }}>
            <img 
              key={`${currentPage}-${activeServerIndex}`}
              src={imageUrl} 
              alt={`Hafezi Quran Page ${currentPage}`}
              className={`max-w-none w-full h-auto object-contain p-2 md:p-6 transition-all duration-700 ${isLoading ? 'opacity-0 scale-95 blur-sm' : 'opacity-100 scale-100 blur-0'}`}
              onLoad={() => {
                setIsLoading(false);
                if (timeoutRef.current) clearTimeout(timeoutRef.current);
              }}
              onError={handleImageError}
            />
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="w-full mt-4 flex justify-between items-center text-[9px] font-black text-gray-300 uppercase tracking-widest px-2">
         <span className="flex items-center gap-1">পৃষ্ঠা {currentPage}</span>
         <span className="text-emerald-600 font-bold bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">নেক্সট পৃষ্ঠা: ডান পাশের বাটন</span>
         <span className="bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded">সোর্স: {SERVERS[activeServerIndex].id}</span>
      </div>
    </div>
  );
};

export default QuranViewer;
