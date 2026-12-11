
// 2026-2027 Akademik Takvim

export const periods = [
  {
    id: 1,
    term: "Güz",
    type: "Vize",
    start: "2026-10-31",
    end: "2026-11-08",
    common: "2026-11-02",
    extra: ["2026-11-14", "2026-11-15"],
  },
  {
    id: 2,
    term: "Güz",
    type: "Final",
    start: "2026-12-26",
    end: "2027-01-03",
    common: "2026-12-28",
    extra: [],
  },
  {
    id: 3,
    term: "Güz",
    type: "Bütünleme",
    start: "2027-01-09",
    end: "2027-01-17",
    common: "2027-01-11",
    extra: [],
  },
  {
    id: 4,
    term: "Bahar",
    type: "Vize",
    start: "2027-03-20",
    end: "2027-03-28",
    common: "2027-03-22",
    extra: ["2027-04-03", "2027-04-04"],
  },
  {
    id: 5,
    term: "Bahar",
    type: "Final",
    start: "2027-05-24",
    end: "2027-06-01",
    common: "2027-05-24",
    extra: [],
  },
  {
    id: 6,
    term: "Bahar",
    type: "Bütünleme",
    start: "2027-06-07",
    end: "2027-06-15",
    common: "2027-06-07",
    extra: [],
  },
];

// Takvim kısıtlamalarının veri tipi

export interface DayRule {
  type: string;
  note: string;
}

// Resmî tatiller ve dış sınav günleri

export const initialRules: Record<string, DayRule> = {
  // ==========================
  // 2026 RESMÎ TATİLLER
  // ==========================

  "2026-08-30": {
    type: "Resmî tatil",
    note: "Zafer Bayramı",
  },

  "2026-10-28": {
    type: "Resmî tatil",
    note: "Cumhuriyet Bayramı öncesi (yarım gün)",
  },

  "2026-10-29": {
    type: "Resmî tatil",
    note: "Cumhuriyet Bayramı",
  },

  // ==========================
  // 2027 RESMÎ TATİLLER
  // ==========================

  "2027-01-01": {
    type: "Resmî tatil",
    note: "Yılbaşı",
  },

  "2027-03-08": {
    type: "Resmî tatil",
    note: "Ramazan Bayramı Arifesi (yarım gün)",
  },

  "2027-03-09": {
    type: "Resmî tatil",
    note: "Ramazan Bayramı 1. Gün",
  },

  "2027-03-10": {
    type: "Resmî tatil",
    note: "Ramazan Bayramı 2. Gün",
  },

  "2027-03-11": {
    type: "Resmî tatil",
    note: "Ramazan Bayramı 3. Gün",
  },

  "2027-04-23": {
    type: "Resmî tatil",
    note: "Ulusal Egemenlik ve Çocuk Bayramı",
  },

  "2027-05-01": {
    type: "Resmî tatil",
    note: "Emek ve Dayanışma Günü",
  },

  "2027-05-15": {
    type: "Resmî tatil",
    note: "Kurban Bayramı Arifesi (yarım gün)",
  },

  "2027-05-16": {
    type: "Resmî tatil",
    note: "Kurban Bayramı 1. Gün",
  },

  "2027-05-17": {
    type: "Resmî tatil",
    note: "Kurban Bayramı 2. Gün",
  },

  "2027-05-18": {
    type: "Resmî tatil",
    note: "Kurban Bayramı 3. Gün",
  },

  "2027-05-19": {
    type: "Resmî tatil",
    note: "Kurban Bayramı 4. Gün ve Atatürk'ü Anma, Gençlik ve Spor Bayramı",
  },

  "2027-07-15": {
    type: "Resmî tatil",
    note: "Demokrasi ve Millî Birlik Günü",
  },

  "2027-08-30": {
    type: "Resmî tatil",
    note: "Zafer Bayramı",
  },

  // ==========================
  // ÖSYM SINAVLARI
  // ==========================

  "2027-03-27": {
    type: "ÖSYM",
    note: "STS Tıp Doktorluğu",
  },

  "2027-03-28": {
    type: "ÖSYM",
    note: "2027-YDS/1",
  },

  "2027-06-19": {
    type: "ÖSYM",
    note: "2027-YKS TYT",
  },

  "2027-06-20": {
    type: "ÖSYM",
    note: "2027-YKS AYT ve YDT",
  },
};
