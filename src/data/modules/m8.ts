import type { Module } from "@/lib/types";

export const m8: Module = {
  id: "m8",
  slug: "accessibility",
  title: "Accessibility & Inclusive Design",
  month: 8,
  level: "Mahir",
  tagline: "Bisa dipakai lebih banyak orang, di lebih banyak keadaan.",
  description: "Aksesibilitas adalah kualitas dasar, bukan bonus. Kamu belajar kontras, navigasi keyboard, label, pesan kesalahan, dan cara kerja pembaca layar.",
  goal: "Kamu bisa membuat produk yang bisa dipakai lebih banyak orang.",
  learningGoals: [
    "Memahami prinsip dasar WCAG.",
    "Memastikan kontras dan ukuran teks memadai.",
    "Mendukung navigasi keyboard dan focus state.",
    "Menulis label dan pesan error yang aksesibel.",
  ],
  illustrationType: "accessibility",
  estimatedHours: 14,
  skills: ["accessibility", "uxThinking"],
  lessons: [
    {
      id: "m8l1",
      title: "Kontras, Keyboard & Tanda Fokus",
      objective: "Memastikan produk bisa dilihat dan dioperasikan oleh semua orang.",
      estimatedMinutes: 24,
      hook: "Coba letakkan mouse-mu dan selesaikan pembelian hanya dengan tombol Tab dan Enter. Di banyak situs, kamu akan tersesat sebelum sampai keranjang, karena tidak kelihatan sedang ada di mana.",
      analogy: "Trotoar landai dibuat untuk kursi roda. Tapi yang ikut terbantu banyak: orang mendorong kereta bayi, membawa koper, anak bersepeda. Aksesibilitas di layar juga begitu.",
      sections: [
        {
          heading: "Empat pertanyaan dasar",
          body: "Pedoman WCAG dibangun di atas empat prinsip. Dalam bahasa sederhana:",
          list: [
            "Bisakah orang menangkapnya? Lewat mata, telinga, atau sentuhan.",
            "Bisakah orang mengoperasikannya? Dengan mouse, keyboard, atau suara.",
            "Bisakah orang memahaminya?",
            "Bisakah alat bantu membacanya?",
          ],
        },
        {
          heading: "Angka kontras yang perlu dihafal",
          body: "Cuma dua: 4,5 banding 1 untuk teks biasa, 3 banding 1 untuk teks besar dan batas elemen seperti kotak isian. Teks besar berarti sekitar 24px, atau 18,5px kalau tebal. Selebihnya biarkan alat pengecek yang menghitung.",
        },
        {
          heading: "Semua bisa dicapai dengan Tab",
          body: "Ada orang yang memakai keyboard karena tangannya gemetar, karena mouse-nya rusak, atau karena lebih cepat. Pastikan urutannya mengikuti urutan baca. Pastikan juga yang muncul saat kursor lewat bisa dibuka dengan keyboard.",
        },
        {
          heading: "Jangan matikan garis fokus",
          body: "Garis yang muncul saat menekan Tab sering dihapus karena dianggap jelek. Padahal itu satu-satunya petunjuk posisi bagi pengguna keyboard. Tidak suka bentuk bawaannya? Ganti dengan yang lebih bagus: garis 3px, warna kontras, sedikit berjarak dari tombol.",
        },
      ],
      steps: {
        title: "Audit aksesibilitas 10 menit",
        items: [
          "Tekan Tab dari atas halaman. Hitung berapa kali kamu kehilangan posisi.",
          "Cek tiga teks yang paling pucat di pengecek kontras.",
          "Perbesar halaman sampai 200%. Ada yang terpotong?",
          "Ubah layar jadi hitam putih. Kalau ada informasi yang hilang, berarti warnanya bicara sendirian.",
        ],
      },
      takeaways: [
        "4,5 banding 1 untuk teks biasa, 3 banding 1 untuk teks besar.",
        "Semua aksi harus bisa dilakukan dengan keyboard.",
        "Garis fokus boleh diganti, tidak boleh dihapus.",
      ],
      goodExample: "Form yang seluruh field dan tombolnya bisa dijangkau lewat Tab, dengan focus ring jelas dan kontras teks yang nyaman dibaca.",
      badExample: "Form dengan outline:none di semua elemen sehingga user keyboard tidak tahu posisinya, plus teks abu tipis yang sulit dibaca.",
      commonMistakes: [
        "Menghapus outline fokus tanpa pengganti.",
        "Kontras teks terlalu rendah.",
        "Aksi penting hanya bisa lewat hover/mouse.",
        "Urutan fokus tidak logis.",
      ],
      designerMahal: "Designer mahal tahu aksesibilitas memperbaiki pengalaman semua orang, bukan hanya minoritas. Kontras yang baik membantu semua mata di bawah matahari.",
      miniDemo: {
        type: "contrast",
        title: "Coba Color Contrast Checker",
        description: "Cek pasangan warna teks dan background lulus standar atau tidak.",
      },
      practice: [
        "Audit kontras 3 website memakai checker.",
        "Pastikan satu form bisa dioperasikan penuh dengan keyboard.",
        "Perbaiki focus state pada komponen interaktif.",
      ],
      checklist: [
        "Kontras teks utama minimal 4.5:1.",
        "Semua aksi bisa via keyboard.",
        "Focus state terlihat jelas.",
        "Urutan fokus logis.",
      ],
      quiz: [
        {
          q: "Klien minta garis fokus dihapus karena “mengganggu”. Jawaban terbaik?",
          options: [
            "Ganti dengan gaya yang selaras dengan brand, yang hanya muncul saat memakai keyboard",
            "Hapus saja, sedikit yang memakainya",
            "Biarkan tanpa berkata apa-apa",
            "Sembunyikan di ponsel saja",
          ],
          answer: 0,
          explain: "Kebutuhannya tetap terpenuhi dan tampilannya tetap rapi. CSS punya :focus-visible untuk itu.",
        },
        {
          q: "Teks isi 16px kontrasnya 3,2 banding 1. Statusnya?",
          options: [
            "Lolos karena di atas 3",
            "Lolos kalau hurufnya tipis",
            "Belum lolos, perlu minimal 4,5 banding 1",
            "Tidak perlu dicek",
          ],
          answer: 2,
          explain: "Batas 3 banding 1 hanya untuk teks besar.",
        },
        {
          q: "Siapa yang terbantu oleh kontras yang baik?",
          options: [
            "Hanya orang dengan gangguan penglihatan",
            "Semua orang, termasuk yang membaca di bawah matahari",
            "Hanya orang tua",
            "Hanya pengguna ponsel murah",
          ],
          answer: 1,
          explain: "Situasi sementara seperti silau membuat siapa pun butuh kontras.",
        },
      ],
    },
    {
      id: "m8l2",
      title: "Label, Pesan Kesalahan & Pembaca Layar",
      objective: "Membuat konten yang dipahami screen reader dan beragam tingkat kemampuan.",
      estimatedMinutes: 22,
      hook: "Kamu mulai mengisi kolom, lalu telepon berdering. Balik lagi, tulisan petunjuknya sudah hilang karena kamu terlanjur mengetik. Ini tadi kolom apa, ya?",
      analogy: "Placeholder itu seperti nama yang ditulis di embun kaca. Membantu sebentar, lalu hilang begitu disentuh. Label itu papan nama yang dipaku.",
      sections: [
        {
          heading: "Label selalu terlihat",
          body: "Tulis nama kolom di atas kotaknya, dan sambungkan di kode supaya pembaca layar menyebutkannya. Placeholder cukup untuk contoh isian, misalnya “nama@email.com”. Bukan untuk nama kolomnya.",
        },
        {
          heading: "Pesan kesalahan yang bisa ditindaklanjuti",
          body: "Pesan yang baik menjawab apa yang salah dan bagaimana memperbaikinya.",
          list: [
            "Kurang: border merah saja.",
            "Lumayan: “Email tidak valid”.",
            "Baik: “Email perlu tanda @, contohnya nama@email.com”.",
          ],
        },
        {
          heading: "Mendengar halaman web",
          body: "Pembaca layar membacakan halaman keras-keras. Penggunanya sering melompat dari judul ke judul, seperti kamu memindai dengan mata. Jadi pakai judul yang berurutan, tombol yang memang tombol, dan nama yang jelas. “Klik di sini” yang diulang enam kali tidak berguna bagi yang mendengar.",
        },
        {
          heading: "Teks alternatif: tulis maksudnya",
          body: "Bayangkan membacakan halaman lewat telepon. Foto produk dijelaskan, ikon keranjang disebut “Buka keranjang”, dan hiasan dilewati saja (alt dikosongkan). Jangan mulai dengan “gambar dari…”, alatnya sudah memberi tahu.",
        },
        {
          heading: "Rancang untuk hari yang buruk",
          body: "Sinyal lemah, layar retak, tangan memegang bayi, bahasa yang bukan bahasa ibu. Hampir semua orang mengalaminya sesekali. Kalimat pendek dan tombol besar menolong semuanya.",
        },
      ],
      steps: {
        title: "Memperbaiki form masuk",
        items: [
          "Pindahkan “Email” dari dalam kotak ke atas kotak.",
          "Ganti “Login gagal” jadi “Email atau kata sandi belum cocok. Coba lagi atau atur ulang kata sandi.”",
          "Beri nama pada ikon mata: “Tampilkan kata sandi”.",
          "Nyalakan pembaca layar di ponselmu (VoiceOver atau TalkBack), tutup mata, dan coba masuk.",
        ],
      },
      takeaways: [
        "Label di atas kotak dan tidak pernah hilang.",
        "Pesan kesalahan menyebut cara memperbaikinya.",
        "Teks alternatif menjelaskan maksud, bukan rupa.",
      ],
      goodExample: "Field email dengan label terlihat 'Email', error 'Email harus mengandung @' di bawah field, dan teks alt deskriptif pada ikon penting.",
      badExample: "Field hanya berisi placeholder 'Email' yang hilang saat diketik, error hanya berupa border merah tanpa teks penjelasan.",
      commonMistakes: [
        "Memakai placeholder sebagai satu-satunya label.",
        "Error hanya ditandai warna.",
        "Tidak ada alt text pada gambar penting.",
        "Bahasa terlalu teknis untuk low literacy.",
      ],
      designerMahal: "Designer mahal merancang untuk konteks terburuk: layar silau, koneksi lambat, user lelah. Jika berhasil di situ, berhasil untuk semua.",
      miniDemo: {
        type: "contrast",
        title: "Uji status warna",
        description: "Pastikan status tidak hanya bergantung pada warna.",
      },
      practice: [
        "Perbaiki form login agar aksesibel (label + error teks).",
        "Buat checklist accessibility untuk timmu.",
        "Tulis alt text untuk 5 gambar fungsional.",
      ],
      checklist: [
        "Setiap field punya label terlihat dan terhubung.",
        "Error disampaikan lewat teks, bukan warna saja.",
        "Gambar penting punya alt text.",
        "Bahasa sederhana dan inklusif.",
      ],
      quiz: [
        {
          q: "Ikon kaca pembesar tanpa tulisan. Nama untuk pembaca layar?",
          options: ["“Ikon kaca pembesar”", "“Gambar”", "Dikosongkan saja", "“Cari”"],
          answer: 3,
          explain: "Sebutkan apa yang terjadi kalau ditekan, bukan bentuk gambarnya.",
        },
        {
          q: "Mana pesan kesalahan yang paling membantu?",
          options: [
            "“Kata sandi salah!”",
            "“Invalid input”",
            "“Kata sandi minimal 8 karakter, sekarang baru 6.”",
            "Border merah berkedip",
          ],
          answer: 2,
          explain: "Orang tahu aturannya, posisinya, dan kekurangannya.",
        },
        {
          q: "Kapan placeholder boleh dipakai?",
          options: [
            "Untuk contoh isian, bersama label yang tetap terlihat",
            "Sebagai pengganti label supaya ringkas",
            "Untuk pesan kesalahan",
            "Tidak pernah sama sekali",
          ],
          answer: 0,
          explain: "Contoh format itu membantu. Yang jadi masalah adalah saat ia menggantikan label.",
        },
      ],
    },
  ],
  checklist: [
    "Memahami prinsip WCAG (POUR).",
    "Bisa mengecek dan memperbaiki kontras.",
    "Mendukung keyboard dan focus state.",
    "Menulis label dan error yang aksesibel.",
  ],
  project: {
    title: "Accessibility Audit & Fix",
    brief: "Audit aksesibilitas 3 halaman, perbaiki form login, dan susun checklist accessibility yang bisa dipakai tim.",
    deliverables: [
      "Laporan audit kontras & keyboard 3 halaman.",
      "Form login yang sudah aksesibel.",
      "Color contrast checklist.",
      "Accessibility checklist tim.",
    ],
  },
};
