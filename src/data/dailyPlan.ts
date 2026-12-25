export interface DailyTask {
  id: string;
  title: string;
  minutes: number;
  description: string;
}

export const DAILY_TASKS: DailyTask[] = [
  {
    id: "theory",
    title: "Baca satu lesson",
    minutes: 30,
    description: "Tangkap satu prinsip yang bisa langsung kamu pakai hari ini. Satu saja cukup.",
  },
  {
    id: "practice",
    title: "Praktik di Figma",
    minutes: 90,
    description: "Tiru satu layar, perbaiki satu layar lama, atau kerjakan latihan dari lesson yang baru dibaca.",
  },
  {
    id: "review",
    title: "Bandingkan dengan karya bagus",
    minutes: 30,
    description: "Pasang karyamu di sebelah referensi. Catat tiga hal yang mereka lakukan dan kamu belum.",
  },
  {
    id: "docs",
    title: "Tulis keputusanmu",
    minutes: 15,
    description: "Hari ini memilih apa, dan kenapa? Catatan pendek ini nanti jadi bahan studi kasus.",
  },
];

export const DAILY_QUOTES: string[] = [
  "Hari ini fokus ke alur yang masuk akal dulu, cantiknya belakangan.",
  "Kalau orang bingung, desainnya yang perlu diperjelas.",
  "Tampilan yang bagus terlihat rapi. Pengalaman yang bagus terasa mudah.",
  "Sedikit setiap hari lebih nempel daripada maraton sebulan sekali.",
  "Sebelum menambah sesuatu, coba hapus sesuatu.",
];
