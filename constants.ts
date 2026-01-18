
import { Qari, Surah, Hadith, Juz } from './types';

export const RECITERS: Qari[] = [
  {
    id: 'sudais',
    name: 'আব্দুর রহমান আস-সুদাইস',
    description: 'মসজিদুল হারামের ইমাম',
    audioPrefix: 'https://server11.mp3quran.net/sds/'
  },
  {
    id: 'shuraim',
    name: 'সাউদ আল-শুরাইম',
    description: 'প্রাক্তন ইমাম, মসজিদুল হারাম',
    audioPrefix: 'https://server7.mp3quran.net/shur/'
  },
  {
    id: 'muayqali',
    name: 'মাহির আল-মুয়াইক্লি',
    description: 'মসজিদুল হারামের ইমাম',
    audioPrefix: 'https://server12.mp3quran.net/maher/'
  },
  {
    id: 'ghamdi',
    name: 'সাআদ আল-গামদী',
    description: 'বিখ্যাত ক্বারী',
    audioPrefix: 'https://server7.mp3quran.net/s_gmd/'
  }
];

export const JUZ_LIST: Juz[] = [
  { number: 1, name: "১ম পারা (আলিফ লাম মীম)", startPage: 1 },
  { number: 2, name: "২য় পারা (সায়াকুল)", startPage: 22 },
  { number: 3, name: "৩য় পারা (তিলকাল রুসুল)", startPage: 42 },
  { number: 4, name: "৪র্থ পারা (লান তানালু)", startPage: 62 },
  { number: 5, name: "৫ম পারা (ওয়াল মুহসানাতু)", startPage: 82 },
  { number: 6, name: "৬ষ্ঠ পারা (লা ইয়ুহিব্বুল্লাহ)", startPage: 102 },
  { number: 7, name: "৭ম পারা (ওয়া ইযা সামিউ)", startPage: 122 },
  { number: 8, name: "৮ম পারা (ওয়া লাউ আন্নানা)", startPage: 142 },
  { number: 9, name: "৯ম পারা (ক্বলাল মালাউ)", startPage: 162 },
  { number: 10, name: "১০ম পারা (ওয়ালামু)", startPage: 182 },
  { number: 11, name: "১১তম পারা (ইয়া’তাযিরুন)", startPage: 202 },
  { number: 12, name: "১২তম পারা (ওয়ামা মিন দাব্বাতিন)", startPage: 222 },
  { number: 13, name: "১৩তম পারা (ওয়ামা উবাররিউ)", startPage: 242 },
  { number: 14, name: "১৪তম পারা (আলিফ লাম রা)", startPage: 262 },
  { number: 15, name: "১৫তম পারা (সুবহানাল্লাযী)", startPage: 282 },
  { number: 16, name: "১৬তম পারা (ক্বলা আলাম)", startPage: 302 },
  { number: 17, name: "১৭তম পারা (ইক্বতারাবা লিন্নাসি)", startPage: 322 },
  { number: 18, name: "১৮তম পারা (ক্বদ আফলাহা)", startPage: 342 },
  { number: 19, name: "১৯তম পারা (ওয়া ক্বলাল্লাযীনা)", startPage: 362 },
  { number: 20, name: "২০তম পারা (আম্মান খালাক্বা)", startPage: 382 },
  { number: 21, name: "২১তম পারা (উতলু মা উহিয়া)", startPage: 402 },
  { number: 22, name: "২২তম পারা (ওয়ামায় ইয়াকনুত)", startPage: 422 },
  { number: 23, name: "২৩তম পারা (ওয়ামালি লা আবুদু)", startPage: 442 },
  { number: 24, name: "২৪তম পারা (ফামান আযলামু)", startPage: 462 },
  { number: 25, name: "২৫তম পারা (ইলাইহি ইউরাদ্দু)", startPage: 482 },
  { number: 26, name: "২৬তম পারা (হা-মীম)", startPage: 502 },
  { number: 27, name: "২৭তম পারা (ক্বলা ফামা খাতবুকুম)", startPage: 522 },
  { number: 28, name: "২৮তম পারা (ক্বদ সামিয়াল্লাহ)", startPage: 542 },
  { number: 29, name: "২৯তম পারা (তাবারকাল্লাযী)", startPage: 562 },
  { number: 30, name: "৩০তম পারা (আম্মা ইয়াতাসাআলুন)", startPage: 582 }
];

export const SURAHS: Surah[] = [
  { number: 1, name: "আল-ফাতিহা", englishName: "Al-Fatihah", numberOfAyahs: 7, startPage: 1 },
  { number: 2, name: "আল-বাকারাহ", englishName: "Al-Baqarah", numberOfAyahs: 286, startPage: 2 },
  { number: 3, name: "আল-ইমরান", englishName: "Al-Imran", numberOfAyahs: 200, startPage: 50 },
  { number: 4, name: "আন-নিসা", englishName: "An-Nisa", numberOfAyahs: 176, startPage: 77 },
  { number: 5, name: "আল-মায়িদাহ", englishName: "Al-Ma'idah", numberOfAyahs: 120, startPage: 106 },
  { number: 6, name: "আল-আনআম", englishName: "Al-An'am", numberOfAyahs: 165, startPage: 128 },
  { number: 7, name: "আল-আরাফ", englishName: "Al-A'raf", numberOfAyahs: 206, startPage: 151 },
  { number: 8, name: "আল-আনফাল", englishName: "Al-Anfal", numberOfAyahs: 75, startPage: 177 },
  { number: 9, name: "আত-তাওবাহ", englishName: "At-Tawbah", numberOfAyahs: 129, startPage: 187 },
  { number: 18, name: "আল-কাহফ", englishName: "Al-Kahf", numberOfAyahs: 110, startPage: 293 },
  { number: 19, name: "মারইয়াম", englishName: "Maryam", numberOfAyahs: 98, startPage: 305 },
  { number: 20, name: "তা-হা", englishName: "Ta-Ha", numberOfAyahs: 135, startPage: 312 },
  { number: 36, name: "ইয়াসিন", englishName: "Ya-Sin", numberOfAyahs: 83, startPage: 440 },
  { number: 55, name: "আর-রহমান", englishName: "Ar-Rahman", numberOfAyahs: 78, startPage: 531 },
  { number: 56, name: "আল-ওয়াকিয়াহ", englishName: "Al-Waqi'ah", numberOfAyahs: 96, startPage: 534 },
  { number: 67, name: "আল-মুলক", englishName: "Al-Mulk", numberOfAyahs: 30, startPage: 562 },
  { number: 73, name: "আল-মুযযাম্মিল", englishName: "Al-Muzzammil", numberOfAyahs: 20, startPage: 574 },
  { number: 112, name: "আল-ইখলাস", englishName: "Al-Ikhlas", numberOfAyahs: 4, startPage: 604 },
  { number: 113, name: "আল-ফালাক", englishName: "Al-Falaq", numberOfAyahs: 5, startPage: 604 },
  { number: 114, name: "আন-নাস", englishName: "An-Nas", numberOfAyahs: 6, startPage: 604 }
];

export const SAMPLE_HADITHS: Hadith[] = [
  {
    id: 1,
    collection: "সহিহ বুখারী",
    category: "ঈমান",
    text: "প্রত্যেক কাজ নিয়তের ওপর নির্ভরশীল। আর মানুষ তার নিয়ত অনুযায়ী ফল পাবে।",
    narrator: "উমর ইবনুল খাত্তাব (রাঃ)",
    reference: "বুখারী ১, মুসলিম ১৯০৭"
  },
  {
    id: 2,
    collection: "সহিহ বুখারী",
    category: "আখলাক",
    text: "তোমাদের মধ্যে সেই ব্যক্তিই সর্বোত্তম, যে কুরআন শেখে এবং অন্যকে শেখায়।",
    narrator: "উসমান ইবনে আফফান (রাঃ)",
    reference: "বুখারী ৫০২৭"
  }
];
