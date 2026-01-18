
export interface Qari {
  id: string;
  name: string;
  description: string;
  audioPrefix: string;
}

export interface Hadith {
  id: number;
  collection: string;
  category: string;
  text: string;
  narrator: string;
  reference: string;
}

export interface Surah {
  number: number;
  name: string;
  englishName: string;
  numberOfAyahs: number;
  startPage: number;
}

export interface Juz {
  number: number;
  name: string;
  startPage: number;
}
