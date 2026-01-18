
import React, { useState, useMemo } from 'react';
import QuranViewer from './components/QuranViewer';
import AudioPanel from './components/AudioPanel';
import DateTimeWidget from './components/DateTimeWidget';
import HadithDashboard from './components/HadithDashboard';
import { RECITERS, SURAHS, JUZ_LIST } from './constants';
import { Qari, Surah } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [selectedQari, setSelectedQari] = useState<Qari>(RECITERS[0]);
  const [isHadithOpen, setIsHadithOpen] = useState<boolean>(false);
  const [isEyeProtection, setIsEyeProtection] = useState<boolean>(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState('');

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= 604) {
      setCurrentPage(page);
    }
  };

  const filteredSurahs = useMemo(() => {
    if (!searchQuery.trim()) return SURAHS;
    
    const cleanQuery = searchQuery.toLowerCase()
      .replace(/^(সূরা|সুরা|surah|sura)\s+/i, '')
      .trim();
    
    return SURAHS.filter(s => {
      const bngName = s.name.toLowerCase();
      const engName = s.englishName.toLowerCase();
      const surahNum = s.number.toString();
      
      return (
        bngName.includes(cleanQuery) || 
        engName.includes(cleanQuery) || 
        surahNum === cleanQuery ||
        s.name.includes(searchQuery) ||
        s.englishName.toLowerCase().includes(searchQuery.toLowerCase())
      );
    });
  }, [searchQuery]);

  return (
    <div className={`min-h-screen transition-colors duration-300 flex flex-col ${isEyeProtection ? 'bg-[#f0e6d2]' : 'bg-[#f8f5f0]'}`}>
      
      {/* Top Header - Date & Time Widget (Moved here as requested) */}
      <div className="bg-emerald-950 text-white py-1.5 px-4 border-b border-emerald-900 shadow-sm overflow-hidden">
        <div className="max-w-7xl mx-auto flex justify-center items-center">
          <DateTimeWidget />
        </div>
      </div>

      {/* Main Header (Sticky) */}
      <header className="bg-emerald-900 text-white p-3 md:p-4 shadow-2xl sticky top-0 z-50 border-b border-emerald-800">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          
          {/* Logo & Sidebar Toggle */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-emerald-800 rounded-xl transition-colors"
              title="মেনু"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"/>
              </svg>
            </button>
            <div className="flex items-center gap-2">
              <div className="bg-white p-1 rounded-lg shadow-inner hidden sm:block">
                <svg className="w-6 h-6 text-emerald-900" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM3.89 9L12 4.57 20.11 9 12 13.43 3.89 9z"/>
                </svg>
              </div>
              <h1 className="text-lg md:text-xl font-bold tracking-tight whitespace-nowrap">হাফেজী কুরআন</h1>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setIsEyeProtection(!isEyeProtection)}
              className={`p-2 rounded-xl transition-all shadow-md ${isEyeProtection ? 'bg-yellow-500 text-emerald-900' : 'bg-emerald-800 text-emerald-200 border border-emerald-700'}`}
              title="আই-প্রটেকশন"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9l-.707.707M16.243 4.243l-.707.707M12 21v-1m0-18a9 9 0 110 18 9 9 0 010-18z"/></svg>
            </button>
            <button 
              onClick={() => setIsHadithOpen(true)}
              className="bg-emerald-800 text-emerald-50 px-3 py-2 rounded-xl text-xs font-bold hover:bg-emerald-700 transition-all border border-emerald-700 flex items-center gap-1.5 shadow-md"
            >
              📜 <span className="hidden sm:inline">হাদিস</span>
            </button>
          </div>

        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        
        {/* Sidebar */}
        <aside className={`${isSidebarOpen ? 'w-80' : 'w-0'} bg-white border-r border-emerald-100 transition-all duration-300 overflow-y-auto no-scrollbar flex flex-col shadow-xl z-40`}>
          <div className="p-4 border-b border-emerald-50">
            <label className="text-[10px] font-bold text-emerald-600 uppercase mb-2 block tracking-widest">সুরা বা পারা খুঁজুন</label>
            <div className="relative">
              <input 
                type="text" 
                placeholder="যেমন: সূরা ওয়াকিয়া..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-emerald-50 border-2 border-emerald-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all outline-none"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-300">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            <div>
              <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">সুরা তালিকা ({filteredSurahs.length})</h3>
              <div className="space-y-1">
                {filteredSurahs.map((surah) => (
                  <button
                    key={surah.number}
                    onClick={() => handlePageChange(surah.startPage)}
                    className={`w-full text-left px-4 py-2.5 rounded-xl text-sm transition-all flex items-center justify-between ${
                      currentPage === surah.startPage 
                        ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200'
                        : 'text-gray-600 hover:bg-emerald-50'
                    }`}
                  >
                    <div className="flex flex-col">
                      <span className="font-bold">{surah.name}</span>
                      <span className="text-[10px] opacity-70 italic">{surah.englishName}</span>
                    </div>
                    <span className={`text-[10px] font-mono ${currentPage === surah.startPage ? 'text-emerald-100' : 'text-emerald-500'}`}>P.{surah.startPage}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">পারা নেভিগেশন</h3>
              <div className="grid grid-cols-2 gap-2">
                {JUZ_LIST.slice(0, 30).map((juz) => (
                  <button
                    key={juz.number}
                    onClick={() => handlePageChange(juz.startPage)}
                    className={`p-2 border rounded-lg text-[10px] font-bold transition-colors ${
                      currentPage >= juz.startPage && (juz.number === 30 || (JUZ_LIST[juz.number] && currentPage < JUZ_LIST[juz.number].startPage))
                      ? 'bg-emerald-100 border-emerald-300 text-emerald-900'
                      : 'bg-white border-emerald-50 text-emerald-900 hover:bg-emerald-50'
                    }`}
                  >
                    {juz.name.split(' ')[0]} {juz.name.split(' ')[1]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 no-scrollbar bg-[#fcfbf9]">
          <div className="max-w-7xl mx-auto grid grid-cols-1 xl:grid-cols-12 gap-8">
            <div className="xl:col-span-8 flex flex-col gap-6">
              <QuranViewer 
                currentPage={currentPage} 
                onPageChange={handlePageChange} 
                isEyeProtection={isEyeProtection}
              />
            </div>

            <div className="xl:col-span-4 flex flex-col gap-6">
              <AudioPanel 
                selectedQari={selectedQari} 
                onQariChange={setSelectedQari} 
              />
              
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-emerald-100">
                <h3 className="text-emerald-900 font-bold mb-3 flex items-center gap-2">
                  <span className="p-1 bg-emerald-100 rounded">💡</span> দ্রুত নেভিগেশন
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  <button onClick={() => handlePageChange(1)} className="p-2 bg-gray-50 rounded-lg text-xs font-bold hover:bg-emerald-50 transition-colors">শুরু (১)</button>
                  <button onClick={() => handlePageChange(604)} className="p-2 bg-gray-50 rounded-lg text-xs font-bold hover:bg-emerald-50 transition-colors">শেষ (৬০৪)</button>
                  <button onClick={() => handlePageChange(293)} className="p-2 bg-gray-50 rounded-lg text-xs font-bold hover:bg-emerald-50 transition-colors">সুরা কাহফ</button>
                  <button onClick={() => handlePageChange(440)} className="p-2 bg-gray-50 rounded-lg text-xs font-bold hover:bg-emerald-50 transition-colors">সুরা ইয়াসিন</button>
                </div>
              </div>

              <div className="bg-emerald-900 p-6 rounded-2xl shadow-xl text-white relative overflow-hidden group">
                <div className="relative z-10">
                  <h4 className="font-bold mb-2">প্রতিদিনের আমল</h4>
                  <p className="text-xs text-emerald-200 leading-relaxed italic">
                    "যে ব্যক্তি দিনে ১০০ বার 'সুবহানাল্লাহি ওয়া বিহামদিহি' পড়বে, তার সমুদ্রের ফেনা পরিমাণ গুনাহ থাকলেও ক্ষমা করা হবে।" (বুখারী)
                  </p>
                </div>
                <div className="absolute -bottom-4 -right-4 text-white/5 group-hover:scale-110 transition-transform">
                  <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/></svg>
                </div>
              </div>
            </div>
          </div>
          
          <footer className="mt-12 py-8 text-center border-t border-emerald-100 text-gray-400">
            <p className="text-sm">© ২০২৪ হাফেজী কুরআন ডিজিটাল প্ল্যাটফর্ম</p>
          </footer>
        </main>
      </div>

      {isHadithOpen && <HadithDashboard onClose={() => setIsHadithOpen(false)} />}
    </div>
  );
};

export default App;
