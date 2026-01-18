
import React, { useState, useRef, useEffect } from 'react';
import { Qari, Surah } from '../types';
import { RECITERS, SURAHS } from '../constants';

interface AudioPanelProps {
  selectedQari: Qari;
  onQariChange: (qari: Qari) => void;
}

const AudioPanel: React.FC<AudioPanelProps> = ({ selectedQari, onQariChange }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedSurah, setSelectedSurah] = useState<Surah>(SURAHS[0]);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const audioUrl = `${selectedQari.audioPrefix}${selectedSurah.number.toString().padStart(3, '0')}.mp3`;

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(console.error);
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.load();
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      }
    }
  }, [audioUrl]);

  return (
    <div className="bg-white rounded-3xl shadow-lg border border-emerald-100 overflow-hidden">
      <div className="bg-emerald-900 p-4 text-white flex justify-between items-center">
        <h3 className="font-bold flex items-center gap-2 text-sm md:text-base">
          <svg className="w-5 h-5 text-emerald-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>
          অডিও তিলাওয়াত
        </h3>
        <span className="text-[10px] bg-emerald-600/50 px-3 py-1 rounded-full text-white font-bold animate-pulse">অনলাইন</span>
      </div>
      
      <div className="p-6 flex flex-col gap-5">
        {/* Reciter Selector */}
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {RECITERS.map((q) => (
            <button 
              key={q.id}
              onClick={() => onQariChange(q)}
              className={`flex-shrink-0 px-4 py-2 rounded-xl text-xs font-bold transition-all border-2 ${selectedQari.id === q.id ? 'bg-emerald-700 text-white border-emerald-700 shadow-md scale-105' : 'bg-gray-50 text-gray-500 border-transparent hover:border-emerald-100'}`}
            >
              {q.name.split(' ')[0]}
            </button>
          ))}
        </div>

        {/* Surah Dropdown within Player */}
        <div className="relative group">
          <select 
            value={selectedSurah.number}
            onChange={(e) => setSelectedSurah(SURAHS.find(s => s.number === parseInt(e.target.value)) || SURAHS[0])}
            className="w-full bg-emerald-50 border-2 border-emerald-100 rounded-2xl px-5 py-3 text-emerald-900 font-bold focus:ring-4 focus:ring-emerald-500/10 outline-none appearance-none cursor-pointer transition-all hover:bg-emerald-100/50"
          >
            {SURAHS.map(s => (
              <option key={s.number} value={s.number}>{s.number}. {s.name}</option>
            ))}
          </select>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-emerald-600 transition-transform group-hover:translate-y-[-40%]">
             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7"/></svg>
          </div>
        </div>

        {/* Player Visualization & Controls */}
        <div className="bg-[#fcfbf9] border border-emerald-50 rounded-3xl p-6 shadow-inner relative overflow-hidden">
          <audio 
            ref={audioRef} 
            src={audioUrl} 
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoadedMetadata}
            onEnded={() => setIsPlaying(false)}
            hidden 
          />
          
          <div className="text-center mb-6">
            <h4 className="text-xl font-bold text-emerald-950 mb-1">{selectedSurah.name}</h4>
            <div className="flex items-center justify-center gap-2">
               <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
               <p className="text-[10px] text-gray-400 font-bold tracking-widest uppercase">{selectedQari.name}</p>
            </div>
          </div>

          {/* Draggable Progress Bar (টাইনা শোনার বার) */}
          <div className="w-full mb-6">
            <div className="relative h-2 bg-emerald-100 rounded-full mb-2 group">
              <div 
                className="absolute top-0 left-0 h-full bg-emerald-600 rounded-full transition-all duration-100 ease-linear shadow-sm shadow-emerald-200"
                style={{ width: `${(currentTime / duration) * 100}%` }}
              ></div>
              <input 
                type="range" 
                min="0" 
                max={duration || 0} 
                step="0.1"
                value={currentTime} 
                onChange={handleSeek}
                className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
            </div>
            <div className="flex justify-between text-[11px] font-mono text-emerald-700/60 font-bold">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Interaction Buttons */}
          <div className="flex justify-center items-center gap-8">
            <button 
              onClick={() => { if(audioRef.current) audioRef.current.currentTime -= 10 }}
              className="w-10 h-10 flex items-center justify-center text-emerald-400 hover:text-emerald-700 hover:bg-emerald-50 rounded-full transition-all active:scale-90"
              title="১০ সেকেন্ড পিছে"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0019 16V8a1 1 0 00-1.6-.8l-5.334 4zM4.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0011 16V8a1 1 0 00-1.6-.8l-5.334 4z"/></svg>
            </button>
            
            <button 
              onClick={togglePlay}
              className="w-16 h-16 bg-emerald-700 text-white rounded-full flex items-center justify-center shadow-xl shadow-emerald-200 hover:bg-emerald-800 hover:scale-110 active:scale-95 transition-all"
            >
              {isPlaying ? (
                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
              ) : (
                <svg className="w-7 h-7 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
              )}
            </button>

            <button 
              onClick={() => { if(audioRef.current) audioRef.current.currentTime += 10 }}
              className="w-10 h-10 flex items-center justify-center text-emerald-400 hover:text-emerald-700 hover:bg-emerald-50 rounded-full transition-all active:scale-90"
              title="১০ সেকেন্ড সামনে"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 5l7 7-7 7M5 5l7 7-7 7"/></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AudioPanel;
