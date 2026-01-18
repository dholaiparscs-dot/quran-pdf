
import React, { useState, useEffect, useCallback } from 'react';

const DateTimeWidget: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [drift, setDrift] = useState(0); 
  const [syncStatus, setSyncStatus] = useState<'syncing' | 'synced' | 'failed'>('syncing');

  const fetchNetworkTime = useCallback(async () => {
    try {
      setSyncStatus('syncing');
      const response = await fetch('https://worldtimeapi.org/api/timezone/Etc/UTC');
      if (response.ok) {
        const data = await response.json();
        const networkUtcTime = new Date(data.utc_datetime).getTime();
        const localTime = Date.now();
        const currentDrift = networkUtcTime - localTime;
        setDrift(currentDrift);
        setSyncStatus('synced');
      } else {
        throw new Error('API error');
      }
    } catch (error) {
      setSyncStatus('failed');
    }
  }, []);

  useEffect(() => {
    fetchNetworkTime();
    const resyncTimer = setInterval(fetchNetworkTime, 300000);
    const clockTimer = setInterval(() => {
      setCurrentTime(new Date(Date.now() + drift));
    }, 1000);

    return () => {
      clearInterval(resyncTimer);
      clearInterval(clockTimer);
    };
  }, [fetchNetworkTime, drift]);

  const dhakaOptions: Intl.DateTimeFormatOptions = {
    timeZone: 'Asia/Dhaka',
  };

  const getBnDaySuffix = (day: number) => {
    if (day === 1) return 'লা';
    if (day === 2 || day === 3) return 'রা';
    if (day === 4) return 'ঠা';
    if (day >= 5 && day <= 18) return 'ই';
    if (day >= 19 && day <= 31) return 'শে';
    return '';
  };

  const getBangabdaData = (date: Date) => {
    const day = date.getDate();
    const month = date.getMonth(); 
    const year = date.getFullYear();

    let bnDay = 0;
    let bnMonth = "";
    let bnYear = year - 593;
    let season = "";

    if (month === 0) { // January
      if (day <= 14) { bnDay = day + 16; bnMonth = "পৌষ"; bnYear -= 1; }
      else { bnDay = day - 14; bnMonth = "মাঘ"; bnYear -= 1; }
    } else if (month === 1) { // February
      if (day <= 13) { bnDay = day + 16; bnMonth = "মাঘ"; bnYear -= 1; }
      else { bnDay = day - 13; bnMonth = "ফাল্গুন"; bnYear -= 1; }
    } else {
      const parts = new Intl.DateTimeFormat('en-US-u-ca-bengali', { day: 'numeric', month: 'long', year: 'numeric' }).formatToParts(date);
      bnDay = parseInt(parts.find(p => p.type === 'day')?.value || '1');
      const enBnMonth = parts.find(p => p.type === 'month')?.value || '';
      bnYear = parseInt(parts.find(p => p.type === 'year')?.value || '1432');
      const bnMonthMap: Record<string, string> = {
        'Boishakh': 'বৈশাখ', 'Jyaistha': 'জ্যৈষ্ঠ', 'Ashada': 'আষাঢ়', 'Shravana': 'শ্রাবণ',
        'Bhadra': 'ভাদ্র', 'Ashwin': 'আশ্বিন', 'Kartika': 'কার্তিক', 'Agrahayana': 'অগ্রহায়ণ',
        'Pousha': 'পৌষ', 'Magha': 'মাঘ', 'Phalguna': 'ফাল্গুন', 'Chaitra': 'চৈত্র'
      };
      bnMonth = bnMonthMap[enBnMonth] || enBnMonth;
    }

    const seasonsMap: Record<string, string> = {
      'বৈশাখ': 'গ্রীষ্ম', 'জ্যৈষ্ঠ': 'গ্রীষ্ম', 'আষাঢ়': 'বর্ষা', 'শ্রাবণ': 'বর্ষা',
      'ভাদ্র': 'শরৎ', 'আশ্বিন': 'শরৎ', 'কার্তিক': 'হেমন্ত', 'অগ্রহায়ণ': 'হেমন্ত',
      'পৌষ': 'শীত', 'মাঘ': 'শীত', 'ফাল্গুন': 'বসন্ত', 'চৈত্র': 'বসন্ত'
    };
    season = seasonsMap[bnMonth] || "শীত";
    return { bnDay, bnMonth, bnYear, season };
  };

  const bnData = getBangabdaData(currentTime);
  const bnNum = bnData.bnDay.toLocaleString('bn-BD');
  const bnYearNum = bnData.bnYear.toLocaleString('bn-BD');
  const bnDaySuffix = getBnDaySuffix(bnData.bnDay);
  const bnDayName = new Intl.DateTimeFormat('bn-BD', { weekday: 'long' }).format(currentTime);

  const formattedTime = currentTime.toLocaleTimeString('bn-BD', {
    ...dhakaOptions,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  });

  const grDay = currentTime.getDate();
  const grMonth = new Intl.DateTimeFormat('bn-BD', { month: 'long' }).format(currentTime);
  const grYear = currentTime.getFullYear().toLocaleString('bn-BD', { useGrouping: false });
  const grSuffix = grDay === 1 ? 'লা' : (grDay === 2 || grDay === 3 ? 'রা' : (grDay === 4 ? 'ঠা' : 'ই'));

  return (
    <div className="flex flex-wrap items-center justify-center gap-x-4 md:gap-x-8 gap-y-1 text-[10px] md:text-[11px] font-bold">
      
      {/* Dynamic Clock Section */}
      <div className="flex items-center gap-2">
        <div className={`w-1.5 h-1.5 rounded-full ${syncStatus === 'synced' ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`}></div>
        <span className="font-mono text-emerald-300 tracking-widest">{formattedTime}</span>
      </div>

      <div className="h-3 w-px bg-white/20 hidden sm:block"></div>

      {/* Bengali Date Section */}
      <div className="flex items-center gap-1.5">
        <span className="text-amber-400">◆</span>
        <span className="text-white">আজকের বাংলা: {bnDayName}, {bnNum}{bnDaySuffix} {bnData.bnMonth} {bnYearNum} বঙ্গাব্দ ({bnData.season})</span>
      </div>

      <div className="h-3 w-px bg-white/20 hidden lg:block"></div>

      {/* Gregorian Date Section */}
      <div className="flex items-center gap-1.5">
        <span className="text-emerald-400">◆</span>
        <span className="text-emerald-50">ইংরেজি: {grDay.toLocaleString('bn-BD')}{grSuffix} {grMonth} {grYear} খ্রিষ্টাব্দ</span>
      </div>

      {/* Static Religious Text Integration */}
      <div className="h-3 w-px bg-white/20 hidden xl:block"></div>
      <div className="hidden xl:flex items-center gap-1.5 text-emerald-300/80">
        <span className="text-emerald-500">•</span>
        <span className="italic uppercase tracking-tighter">সর্বদা আল্লাহর স্মরণে থাকুন</span>
      </div>
    </div>
  );
};

export default DateTimeWidget;
