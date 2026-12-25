import type { Module } from "@/lib/types";

export const m4: Module = {
  id: "m4",
  slug: "user-research",
  title: "User Research & Usability Testing",
  month: 4,
  level: "Intermediate",
  tagline: "Berhenti menebak, mulai bertanya.",
  description: "Berhenti menebak. Kamu belajar bertanya tanpa menggiring, mengolah catatan jadi keputusan, dan mengaudit produk dengan daftar yang jelas.",
  goal: "Kamu mengambil keputusan desain dari bukti, bukan dari perasaan.",
  learningGoals: [
    "Menyusun pertanyaan interview yang tidak menggiring jawaban.",
    "Menjalankan usability testing sederhana dan membaca hasilnya.",
    "Mengubah catatan mentah menjadi insight lewat affinity mapping.",
    "Memprioritaskan masalah dengan matriks impact vs effort.",
    "Mengaudit produk dan menulis temuan yang bisa langsung dikerjakan.",
  ],
  illustrationType: "wireframe",
  estimatedHours: 17,
  skills: ["research", "uxThinking"],
  lessons: [
    {
      id: "m4l1",
      title: "Wawancara & Uji Coba: Mendengar Tanpa Menggiring",
      objective: "Menggali kebutuhan asli user lewat pertanyaan terbuka dan observasi.",
      estimatedMinutes: 26,
      hook: "“Fitur ini bagus, kan?” Temanmu mengangguk. Dua bulan kemudian tidak ada yang memakainya, termasuk temanmu. Dia tidak bohong, dia cuma sopan.",
      analogy: "Dokter yang baik tidak bertanya, “Kamu kena tipes, ya?” Dia bertanya, “Sakitnya sejak kapan? Coba ceritakan kemarin makan apa.” Jawaban yang berguna datang dari cerita, bukan dari persetujuan.",
      sections: [
        {
          heading: "Tanya yang sudah terjadi",
          body: "Orang payah menebak masa depannya sendiri. “Apakah kamu akan memakai aplikasi ini?” hampir selalu dijawab iya. Tanyakan kejadian nyata: “Kapan terakhir kali kamu pesan travel? Ceritakan dari awal.” Dari situ kamu dapat detail yang tidak mungkin dikarang.",
        },
        {
          heading: "Lubang, bukan bor",
          body: "Orang membeli bor karena ingin lubang di dinding, dan ingin lubang karena mau memajang foto keluarga. Cara berpikir ini disebut Jobs To Be Done. Terus tanya “supaya apa?” sampai kamu menemukan tujuan aslinya. Kadang jawabannya bukan bor, tapi perekat dinding.",
        },
        {
          heading: "Uji coba: beri tugas, lalu diam",
          body: "Jangan minta pendapat. Beri tugas: “Kamu mau kirim uang 50 ribu ke adikmu. Silakan.” Lalu tahan mulutmu. Saat orang bingung, itulah data yang kamu cari.",
          list: [
            "Minta dia berpikir sambil bersuara.",
            "Catat kata yang dia pakai saat mencari sesuatu.",
            "Kalau dia bertanya, balikkan: “Menurutmu di mana?”",
          ],
        },
        {
          heading: "Lima orang dulu",
          body: "Untuk satu kelompok pengguna yang mirip, sekitar lima orang biasanya sudah memunculkan sebagian besar masalah besar. Uji lima, perbaiki, lalu uji lima lagi. Itu lebih berguna daripada menguji 15 orang sekaligus pada desain yang sama.",
        },
      ],
      steps: {
        title: "Menguji alur pesan makanan dalam satu sore",
        items: [
          "Tulis satu tugas nyata: “Pesan nasi goreng tanpa bawang untuk diantar ke kantor.”",
          "Ajak tiga orang yang memang biasa pesan makanan. Bukan sesama designer.",
          "Diam dan catat. Dua dari tiga mencari “tanpa bawang” di halaman pembayaran.",
          "Simpulkan: kolom catatan ada di tempat yang salah. Pindahkan ke halaman menu, lalu uji lagi.",
        ],
      },
      takeaways: [
        "Tanya kejadian terakhir, bukan rencana ke depan.",
        "Saat uji coba, beri tugas lalu diam.",
        "Uji sedikit orang, perbaiki, lalu ulangi.",
      ],
      goodExample: "“Ceritakan terakhir kali kamu memakainya.” Orangnya bercerita, dan masalah yang nyata muncul sendiri.",
      badExample: "“Fitur ini bagus, kan?” Orangnya mengangguk karena sopan, dan kamu tidak belajar apa-apa.",
      commonMistakes: [
        "Mengajukan pertanyaan yang menggiring jawaban.",
        "Membantu user saat usability testing.",
        "Membuat persona karangan tanpa data.",
        "Meniru kompetitor tanpa memahami konteks.",
      ],
      designerMahal: "Designer mahal jatuh cinta pada masalah, bukan pada solusinya. Mereka rela idenya salah demi menemukan kebenaran tentang user.",
      miniDemo: {
        type: "none",
        title: "Simulasi interview",
        description: "Latih 10 pertanyaan interview dan uji ke 5 orang di sekitarmu.",
      },
      practice: [
        "Tulis 10 pertanyaan interview terbuka.",
        "Simulasikan interview ke 5 user.",
        "Jalankan usability test 1 tugas ke 3 orang.",
      ],
      checklist: [
        "Pertanyaan terbuka dan tidak menggiring.",
        "Saat testing, kamu diam dan mengamati.",
        "Persona dibangun dari data, bukan karangan.",
        "Mendapat minimal 3 temuan nyata.",
      ],
      quiz: [
        {
          q: "Pertanyaan mana yang paling berguna?",
          options: [
            "“Ceritakan terakhir kali kamu telat bayar tagihan.”",
            "“Kamu suka aplikasi pengingat tagihan?”",
            "“Menurutmu fitur ini penting, kan?”",
            "“Berapa nilai desain ini, 1 sampai 10?”",
          ],
          answer: 0,
          explain: "Kejadian nyata berisi detail. Tiga lainnya mengundang jawaban sopan.",
        },
        {
          q: "Peserta uji coba bertanya, “Ini tombol simpannya di mana, ya?” Jawabanmu?",
          options: [
            "“Di pojok kanan atas.”",
            "“Memang agak tersembunyi, maaf.”",
            "“Menurutmu, biasanya di mana?”",
            "“Lewati saja dulu.”",
          ],
          answer: 2,
          explain: "Tempat yang dia sebut adalah tempat tombol itu seharusnya berada.",
        },
        {
          q: "Lima orang pertama semuanya tersangkut di langkah yang sama. Langkah berikutnya?",
          options: [
            "Tambah 20 peserta supaya yakin",
            "Perbaiki langkah itu, lalu uji lagi",
            "Tulis panduan pemakaian",
            "Ganti pesertanya",
          ],
          answer: 1,
          explain: "Masalahnya sudah jelas. Waktu lebih berguna dipakai untuk memperbaiki lalu menguji versi barunya.",
        },
      ],
    },
    {
      id: "m4l2",
      title: "Sintesis: Mengubah Tumpukan Catatan Jadi Keputusan",
      objective: "Menyaring data mentah menjadi insight dan prioritas yang bisa ditindaklanjuti.",
      estimatedMinutes: 22,
      hook: "Kamu selesai mewawancarai lima orang. Hasilnya 14 halaman catatan. Bosmu bertanya, “Jadi, apa yang harus kita ubah?” Empat belas halaman itu belum bisa menjawab.",
      analogy: "Sintesis itu seperti membongkar belanjaan. Kamu kumpulkan yang sejenis, baru kelihatan: sabun ada empat, beras tidak ada sama sekali.",
      sections: [
        {
          heading: "Satu temuan, satu kertas",
          body: "Tulis setiap kejadian di satu kertas tempel, dengan kata-kata orangnya kalau bisa. “Bingung cari struk” lebih berguna daripada “masalah navigasi”. Lalu tempel semuanya dan dekatkan yang mirip. Beri nama kelompoknya belakangan, setelah kelompoknya terbentuk sendiri.",
        },
        {
          heading: "Dari “apa” ke “kenapa”",
          body: "Observasi adalah yang kamu lihat: orang mengetuk logo tiga kali. Insight adalah alasannya: mereka mengira logo itu tombol ke beranda, seperti di situs lain. Observasi mengarah ke tambalan, insight mengarah ke solusi.",
        },
        {
          heading: "Format insight yang siap pakai",
          body: "Kalau bingung menulisnya, isi pola ini: [siapa] kesulitan [melakukan apa] karena [alasan], sehingga [akibatnya]. Contoh: penumpang baru kesulitan memilih titik jemput karena namanya memakai kode kantor, sehingga mereka menelepon admin.",
        },
        {
          heading: "Mana yang dikerjakan dulu?",
          body: "Gambar dua garis: dampak dan usaha. Tempel masalahmu di sana.",
          list: [
            "Dampak besar, usaha kecil: kerjakan minggu ini.",
            "Dampak besar, usaha besar: rencanakan.",
            "Dampak kecil, usaha kecil: selipkan kalau sempat.",
            "Dampak kecil, usaha besar: tinggalkan.",
          ],
        },
      ],
      steps: {
        title: "Menyarikan lima wawancara dalam 45 menit",
        items: [
          "Pecah catatan jadi sekitar 30 kertas. Satu kertas satu kejadian, beri inisial orangnya.",
          "Kelompokkan tanpa bicara selama 10 menit. Muncul lima kelompok.",
          "Cari kelompok yang isinya dari orang berbeda-beda. Empat dari lima orang bingung soal titik jemput.",
          "Tulis satu insight dan satu usulan: ganti kode dengan nama tempat yang dikenal, tambah foto.",
        ],
      },
      takeaways: [
        "Satu kertas untuk satu kejadian, pakai kata-kata aslinya.",
        "Insight menjawab kenapa, bukan cuma apa.",
        "Tutup setiap insight dengan satu usulan.",
      ],
      goodExample: "Catatan dikelompokkan jadi tiga tema dengan nama yang jelas. Tema terbesar langsung kelihatan.",
      badExample: "Belasan catatan bertebaran tanpa kelompok. Semuanya terlihat sama penting, jadi tidak ada yang dikerjakan.",
      commonMistakes: [
        "Menyajikan data mentah tanpa menyaring insight.",
        "Mencampur observasi dengan kesimpulan tanpa bukti.",
        "Memprioritaskan berdasarkan selera, bukan impact/effort.",
        "Insight tidak diikuti rekomendasi konkret.",
      ],
      designerMahal: "Designer mahal mengubah riset menjadi keputusan. Riset yang tidak mengubah desain hanyalah arsip yang mahal.",
      miniDemo: {
        type: "none",
        title: "Latihan affinity map",
        description: "Kelompokkan temuan menjadi tema dan tarik 3 insight utama.",
      },
      practice: [
        "Buat affinity map dari hasil interviewmu.",
        "Susun pain point map perjalanan user.",
        "Buat laporan insight 1 halaman dengan rekomendasi.",
      ],
      checklist: [
        "Temuan dikelompokkan menjadi tema.",
        "Setiap insight punya bukti dan menjelaskan 'kenapa'.",
        "Masalah diprioritaskan dengan impact vs effort.",
        "Ada rekomendasi konkret yang bisa dieksekusi.",
      ],
      quiz: [
        {
          q: "Mana yang termasuk insight?",
          options: [
            "Tiga orang tidak memakai kode diskon",
            "Kolom diskon ada di bawah halaman",
            "Orang tidak suka diskon",
            "Orang mengira diskon sudah otomatis terpakai karena aplikasi lain begitu",
          ],
          answer: 3,
          explain: "Ada alasannya. Yang lain masih sebatas pengamatan, atau kesimpulan yang melompat.",
        },
        {
          q: "Satu kelompok berisi 8 kertas, tapi semuanya dari satu orang. Bagaimana menyikapinya?",
          options: [
            "Jadikan prioritas utama karena kertasnya paling banyak",
            "Buang kelompoknya",
            "Tandai sebagai dugaan, lalu cek ke orang lain",
            "Gandakan kertasnya",
          ],
          answer: 2,
          explain: "Banyak kertas bukan berarti banyak orang. Hitung orangnya, bukan kertasnya.",
        },
        {
          q: "Masalah mana yang dikerjakan lebih dulu?",
          options: [
            "Label tombol membingungkan banyak orang dan bisa diganti hari ini",
            "Warna ikon kurang pas menurut satu orang",
            "Menulis ulang seluruh sistem pembayaran",
            "Menambah animasi di halaman profil",
          ],
          answer: 0,
          explain: "Dampaknya besar, usahanya kecil.",
        },
      ],
    },
    {
      id: "m4l3",
      title: "Audit Desain: Mencari Masalah Sebelum Pengguna",
      objective: "Memeriksa produk dengan daftar prinsip kegunaan dan menulis temuan yang bisa langsung dikerjakan.",
      estimatedMinutes: 26,
      hook: "Seorang pemilik toko online bertanya, “Menurutmu, aplikasiku kurangnya apa?” Kalau jawabanmu “kurang modern”, dia tidak tahu harus mengubah apa. Kamu juga tidak.",
      analogy: "Audit desain itu seperti servis motor. Montir tidak bilang “motornya kurang enak”. Dia punya daftar: rem, oli, ban, rantai. Lalu dia bilang, “Kampas rem belakang tipis, ganti minggu ini.”",
      sections: [
        {
          heading: "Periksa dengan daftar, bukan selera",
          body: "Ada sepuluh prinsip kegunaan terkenal yang dirangkum Jakob Nielsen. Untuk mulai, enam ini sudah menangkap banyak masalah.",
          list: [
            "Apakah pengguna tahu apa yang sedang terjadi?",
            "Apakah bahasanya bahasa sehari-hari?",
            "Bisakah membatalkan atau kembali?",
            "Apakah hal yang sama terlihat dan bekerja sama?",
            "Apakah kesalahan dicegah sebelum terjadi?",
            "Apakah pesan kesalahannya memberi jalan keluar?",
          ],
        },
        {
          heading: "Jalan-jalan sebagai pengguna",
          body: "Jangan memeriksa layar secara acak. Pilih satu tugas, misalnya membeli lalu mengembalikan barang, dan kerjakan dari awal sampai akhir. Ambil tangkapan layar di tiap langkah. Beri nomor di setiap titik yang membuatmu berhenti berpikir.",
        },
        {
          heading: "Beri tingkat keparahan",
          body: "Tidak semua temuan sama beratnya. Pakai tiga tingkat: berat (orang gagal menyelesaikan tugas), sedang (berhasil tapi kesal), ringan (kurang rapi). Tanpa tingkat, pemilik produk akan mulai dari yang paling mudah, bukan yang paling penting.",
        },
        {
          heading: "Audit bukan pengganti uji coba",
          body: "Audit cepat dan murah, tapi tetap tebakan ahli. Ia bagus untuk membersihkan masalah yang jelas, supaya waktu uji coba dengan pengguna sungguhan tidak habis untuk hal yang sebenarnya sudah kelihatan.",
        },
      ],
      steps: {
        title: "Mengaudit halaman pembayaran",
        items: [
          "Tentukan tugas: bayar satu kaus dengan transfer bank.",
          "Kerjakan sambil menangkap layar. Ada 6 langkah.",
          "Tulis temuan dengan pola masalah, akibat, usulan. “Ongkir baru muncul di langkah terakhir, orang kaget dan mundur. Tampilkan perkiraan ongkir di keranjang.”",
          "Urutkan dari yang berat. Kirim lima teratas, bukan lima puluh.",
        ],
      },
      takeaways: [
        "Pakai daftar prinsip supaya temuanmu bukan soal selera.",
        "Tulis masalah, akibat, lalu usulan.",
        "Beri tingkat keparahan supaya jelas mulai dari mana.",
      ],
      goodExample: "Temuan diberi nomor di layar, tiap nomor menyebut masalah, akibat, dan usulan. Tim tahu harus mulai dari nomor satu.",
      badExample: "Layar dikirim dengan catatan “kurang modern, kurang enak dilihat”. Tim menebak-nebak, lalu hanya mengganti warna.",
      commonMistakes: [
        "Menulis selera pribadi sebagai temuan.",
        "Menyerahkan puluhan temuan tanpa urutan.",
        "Hanya mengkritik tanpa usulan.",
        "Menganggap audit sudah cukup, lalu tidak pernah menguji ke pengguna.",
      ],
      designerMahal: "Designer mahal menyampaikan kritik yang bisa dikerjakan besok pagi. Nadanya ramah, buktinya jelas, dan prioritasnya tidak bisa salah paham.",
      miniDemo: {
        type: "contrast",
        title: "Latihan audit kontras",
        description: "Cari pasangan warna yang gagal, lalu perbaiki sampai lolos 4,5 banding 1.",
      },
      practice: [
        "Audit satu alur di aplikasi yang kamu pakai, temukan 5 masalah.",
        "Beri tingkat keparahan dan usulan untuk tiap temuan.",
        "Tulis ulang satu temuan supaya terdengar membantu, bukan menyerang.",
      ],
      checklist: [
        "Setiap temuan punya bukti tangkapan layar.",
        "Setiap temuan menyebut akibatnya untuk pengguna.",
        "Ada tingkat keparahan.",
        "Ada usulan yang realistis.",
      ],
      quiz: [
        {
          q: "Mana temuan audit yang paling berguna?",
          options: [
            "“Tampilannya kurang modern.”",
            "“Saya tidak suka warna hijaunya.”",
            "“Tombol hapus tidak bisa dibatalkan, jadi salah tekan menghilangkan data. Tambahkan pilihan urungkan.”",
            "“Tombolnya aneh.”",
          ],
          answer: 2,
          explain: "Ada masalah, akibat, dan usulan. Tim bisa langsung bekerja.",
        },
        {
          q: "Kamu menemukan: (A) ikon sedikit miring, (B) tombol bayar tidak bisa ditekan di ponsel kecil. Bagaimana mengurutkannya?",
          options: [
            "B berat, A ringan",
            "A berat, B sedang",
            "Keduanya sedang",
            "Tidak perlu diurutkan",
          ],
          answer: 0,
          explain: "B membuat orang gagal membeli. A cuma kurang rapi.",
        },
        {
          q: "Kapan uji coba dengan pengguna tetap diperlukan?",
          options: [
            "Tidak perlu kalau auditnya sudah lengkap",
            "Hanya kalau ada anggaran besar",
            "Sebelum ada desain sama sekali",
            "Setelah audit, untuk melihat hal yang tidak terpikir oleh ahli",
          ],
          answer: 3,
          explain: "Audit menangkap masalah yang umum. Kebingungan yang khas dari penggunamu hanya muncul saat mereka mencoba.",
        },
      ],
    },
  ],
  checklist: [
    "Bisa menyusun dan menjalankan interview.",
    "Bisa menjalankan usability testing sederhana.",
    "Bisa mengubah temuan menjadi insight.",
    "Bisa memprioritaskan masalah dengan matriks.",
  ],
  project: {
    title: "Research Sprint Mini",
    brief: "Lakukan riset singkat pada satu produk: interview, usability test, affinity map, dan laporan insight dengan rekomendasi redesign.",
    deliverables: [
      "Daftar 10 pertanyaan interview.",
      "Catatan usability test 3 user.",
      "Affinity map dengan 3 insight utama.",
      "Laporan insight 1 halaman + rekomendasi.",
    ],
  },
};
