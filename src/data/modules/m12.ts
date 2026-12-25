import type { Module } from "@/lib/types";

export const m12: Module = {
  id: "m12",
  slug: "portfolio-international",
  title: "Portfolio International",
  month: 12,
  level: "Mahir",
  tagline: "Ceritakan cara berpikirmu, lalu dapatkan kerja pertamamu.",
  description: "Saatnya bercerita. Kamu menyusun studi kasus, berlatih presentasi, dan menyiapkan diri untuk klien pertama: dari penawaran sampai dibayar.",
  goal: "Kamu punya portfolio yang menunjukkan cara berpikir, dan siap menerima pekerjaan pertama.",
  learningGoals: [
    "Menyusun case study dengan alur problem ke result.",
    "Menulis narasi yang menunjukkan proses berpikir.",
    "Menyiapkan presentasi portfolio untuk interview.",
    "Menghindari kesalahan umum portfolio junior.",
    "Menyusun penawaran sederhana untuk klien pertama.",
  ],
  illustrationType: "portfolio",
  estimatedHours: 22,
  skills: ["portfolio", "uxThinking", "productThinking"],
  lessons: [
    {
      id: "m12l1",
      title: "Studi Kasus: Menceritakan Cara Berpikirmu",
      objective: "Menyusun studi kasus yang menunjukkan proses, bukan hanya hasil akhir.",
      estimatedMinutes: 30,
      hook: "Seorang perekrut membuka 60 portfolio sore ini. Punyamu dapat waktu semenit, mungkin kurang. Tiga puluh gambar mockup tidak akan bercerita apa-apa dalam semenit.",
      analogy: "Studi kasus itu seperti cerita detektif. Yang bikin orang betah bukan pelakunya, tapi bagaimana petunjuknya dirangkai sampai ketemu.",
      sections: [
        {
          heading: "Ringkasan di paling atas",
          body: "Anggap pembacamu hanya membaca layar pertama. Taruh di sana: masalahnya apa, kamu mengerjakan bagian mana, dan hasilnya apa. Kalau menarik, dia akan menggulir. Kalau tidak sempat, dia tetap tahu intinya.",
        },
        {
          heading: "Kerangka yang bisa dipakai ulang",
          body: "Tidak harus kaku, tapi urutan ini mudah diikuti.",
          list: [
            "Masalah dan untuk siapa.",
            "Peranmu dan batasannya (waktu, tim, teknologi).",
            "Satu atau dua temuan yang mengubah arah.",
            "Pilihan yang kamu pertimbangkan, dan alasan memilihnya.",
            "Hasil akhir.",
            "Apa yang terjadi setelahnya, dan apa yang akan kamu ubah.",
          ],
        },
        {
          heading: "Tunjukkan belokannya",
          body: "Bagian paling menarik adalah saat kamu salah. “Awalnya kami membuat tiga langkah. Saat diuji, empat dari lima orang berhenti di langkah dua. Jadi kami gabungkan.” Satu paragraf itu membuktikan lebih banyak daripada sepuluh gambar.",
        },
        {
          heading: "Belum punya klien? Tetap bisa",
          body: "Perbaiki aplikasi yang kamu pakai sendiri, bantu usaha tetangga, atau kerjakan proyek dari modul di sini. Tulis jelas bahwa ini proyek latihan. Dan jangan mengarang angka. “Diuji ke 5 orang, 4 berhasil” yang nyata jauh lebih kuat daripada “konversi naik 300%” yang tidak bisa dibuktikan.",
        },
      ],
      steps: {
        title: "Menulis layar pertama studi kasus",
        items: [
          "Judul berisi hasilnya: “Memangkas pesan travel dari 9 langkah jadi 4”.",
          "Dua kalimat masalah: siapa yang kesulitan, dan apa akibatnya.",
          "Satu baris peran: “Saya mengerjakan riset, alur, dan UI selama 3 minggu bersama satu developer.”",
          "Satu gambar sebelum dan sesudah. Berhenti di situ, sisanya di bawah.",
        ],
      },
      takeaways: [
        "Layar pertama harus bisa berdiri sendiri.",
        "Ceritakan keputusan dan belokannya, bukan cuma hasilnya.",
        "Angka kecil yang nyata mengalahkan angka besar yang dikarang.",
      ],
      goodExample: "Studi kasus dibuka dengan masalah, temuan, dan hasil. Dalam semenit orang tahu cara berpikirmu.",
      badExample: "Tiga puluh mockup berjajar tanpa cerita. Cantik, tapi tidak ada yang bisa ditanyakan saat wawancara.",
      commonMistakes: [
        "Hanya menampilkan hasil akhir tanpa proses.",
        "Tidak menjelaskan masalah dan target user.",
        "Mengarang metrik yang tidak nyata.",
        "Terlalu panjang tanpa poin yang jelas.",
      ],
      designerMahal: "Designer mahal menjual cara berpikir, bukan sekadar gambar. Mereka tahu satu case study mendalam mengalahkan sepuluh mockup dangkal.",
      miniDemo: {
        type: "none",
        title: "Pakai Portfolio Guide",
        description: "Ikuti template case study di halaman Portfolio Builder.",
      },
      practice: [
        "Susun outline 1 case study dengan struktur lengkap.",
        "Tulis problem statement dan satu insight kunci.",
        "Tulis bagian result dan learning secara jujur.",
      ],
      checklist: [
        "Ada problem statement dan target user.",
        "Proses dan keputusan terlihat, bukan hanya hasil.",
        "Ada bukti pengujian dan iterasi.",
        "Result dan learning ditulis jujur.",
      ],
      quiz: [
        {
          q: "Mana judul studi kasus yang paling kuat?",
          options: [
            "“Travel App UI Kit”",
            "“Redesign Project #3”",
            "“Beautiful Modern Mobile App”",
            "“Memangkas pesan travel dari 9 langkah jadi 4”",
          ],
          answer: 3,
          explain: "Orang tahu masalah dan hasilnya sebelum membaca isinya.",
        },
        {
          q: "Proyekmu cuma latihan dan belum pernah dirilis. Bagaimana menulis hasilnya?",
          options: [
            "Tulis perkiraan “konversi naik 40%”",
            "Lewati bagian hasil",
            "Tulis hasil uji coba yang benar-benar kamu lakukan",
            "Tulis seolah sudah dirilis",
          ],
          answer: 2,
          explain: "Jujur soal batasnya, dan tetap ada bukti.",
        },
        {
          q: "Bagian mana yang paling menunjukkan cara berpikirmu?",
          options: [
            "Pilihan yang kamu tolak beserta alasannya",
            "Jumlah layar yang kamu buat",
            "Daftar aplikasi yang kamu kuasai",
            "Mockup ponsel miring",
          ],
          answer: 0,
          explain: "Menolak ide bagus demi ide yang lebih cocok adalah inti pekerjaan designer.",
        },
      ],
    },
    {
      id: "m12l2",
      title: "Presentasi Portfolio & Wawancara",
      objective: "Menyampaikan karya secara percaya diri dan terstruktur saat interview.",
      estimatedMinutes: 26,
      hook: "“Kenapa tombolnya di bawah?” Kamu tahu jawabannya. Kamu memikirkannya dua hari. Tapi yang keluar dari mulutmu, “Biar bagus aja, sih.”",
      analogy: "Presentasi portfolio itu seperti menemani orang keliling rumah yang kamu rancang. Kamu tidak membacakan daftar ubin. Kamu bilang, “Dapurnya di sini supaya kelihatan dari ruang main anak.”",
      sections: [
        {
          heading: "Halaman depan: tiga karya terbaik",
          body: "Orang menilai dari karya terlemahmu. Jadi pilih tiga yang paling kuat dan paling mirip dengan pekerjaan yang kamu incar. Di atasnya, satu kalimat: siapa kamu dan kamu membantu siapa.",
        },
        {
          heading: "Susun presentasi 10 menit",
          body: "Bagi waktunya supaya bagian keputusan dapat porsi terbesar.",
          list: [
            "1 menit: masalah dan peranmu.",
            "2 menit: temuan yang mengubah arah.",
            "4 menit: dua keputusan penting dan alasannya.",
            "2 menit: hasil.",
            "1 menit: yang akan kamu ubah.",
          ],
        },
        {
          heading: "Satu slide, satu hal",
          body: "Kalau slide-mu penuh tulisan, orang membaca dan berhenti mendengarkan. Tulis satu kalimat besar dan satu gambar. Selebihnya dari mulutmu.",
        },
        {
          heading: "Menjawab “kenapa”",
          body: "Pakai pola: pilihan, alasan, pengorbanan. “Saya taruh tombolnya di bawah karena dipakai sambil berdiri di bus. Konsekuensinya, daftar jadi lebih pendek satu baris.” Kalau tidak tahu, bilang tidak tahu, lalu jelaskan cara kamu akan mencari tahu.",
        },
      ],
      steps: {
        title: "Latihan satu malam sebelum wawancara",
        items: [
          "Pilih satu studi kasus. Tulis lima keputusan di dalamnya.",
          "Untuk tiap keputusan, tulis satu alasan dan satu pengorbanan.",
          "Ceritakan ke teman selama 10 menit sambil direkam. Dengarkan lagi, dan potong bagian yang membuatmu bosan.",
          "Siapkan dua pertanyaan untuk mereka, misalnya: “Keputusan desain apa yang paling sering diperdebatkan di tim ini?”",
        ],
      },
      takeaways: [
        "Tiga karya kuat mengalahkan sepuluh karya biasa.",
        "Jawab dengan pilihan, alasan, dan pengorbanan.",
        "Satu slide untuk satu hal.",
      ],
      goodExample: "Satu slide satu kalimat besar. Orang mendengarkan ceritamu, bukan membaca layar.",
      badExample: "Slide penuh paragraf kecil. Orang sibuk membaca, dan suaramu jadi latar belakang.",
      commonMistakes: [
        "Menampilkan terlalu banyak proyek tanpa kurasi.",
        "Membaca slide alih-alih bercerita.",
        "Tidak bisa menjelaskan alasan keputusan.",
        "Mengabaikan sudut pandang penilai.",
      ],
      designerMahal: "Designer mahal mempresentasikan keputusan dengan percaya diri dan rendah hati sekaligus. Mereka memimpin cerita, bukan dipimpin slide.",
      miniDemo: {
        type: "none",
        title: "Latih presentasi",
        description: "Presentasikan satu case study dalam 7 menit tanpa membaca slide.",
      },
      practice: [
        "Buat portfolio homepage sederhana dengan 3 karya.",
        "Susun 1 presentation deck untuk interview.",
        "Latih menjawab 'kenapa' untuk 5 keputusan desainmu.",
      ],
      checklist: [
        "Homepage menampilkan 3 karya terkurasi.",
        "Punya deck yang mengalir per case study.",
        "Bisa menjelaskan alasan tiap keputusan.",
        "Sudah dicek dari sudut pandang penilai.",
      ],
      quiz: [
        {
          q: "Kamu punya 9 karya, 4 di antaranya biasa saja. Apa yang ditampilkan?",
          options: [
            "Semuanya, supaya terlihat produktif",
            "Yang paling baru",
            "Tiga yang paling kuat dan relevan",
            "Yang paling berwarna",
          ],
          answer: 2,
          explain: "Karya lemah menurunkan kesan karya kuat.",
        },
        {
          q: "Pewawancara bertanya hal yang tidak kamu tahu. Jawaban terbaik?",
          options: [
            "“Saya belum tahu. Saya akan mulai dengan mengecek data dan bertanya ke pengguna.”",
            "Mengarang jawaban yang terdengar yakin",
            "Mengganti topik",
            "Diam",
          ],
          answer: 0,
          explain: "Kejujuran ditambah cara berpikir lebih berharga daripada tebakan.",
        },
        {
          q: "Mana jawaban “kenapa” yang paling lengkap?",
          options: [
            "“Karena lebih bagus.”",
            "“Karena aplikasi lain begitu.”",
            "“Karena klien minta.”",
            "“Saya gabungkan dua langkah karena orang berhenti di sana. Akibatnya layarnya jadi lebih panjang.”",
          ],
          answer: 3,
          explain: "Ada pilihan, alasan, dan pengorbanan.",
        },
      ],
    },
    {
      id: "m12l3",
      title: "Klien Pertama: Harga, Kesepakatan & Kerja yang Tenang",
      objective: "Menyusun penawaran sederhana dan menjaga proyek tetap sehat dari awal sampai dibayar.",
      estimatedMinutes: 26,
      hook: "“Desain aplikasi berapa, Kak?” Kamu jawab cepat, “Satu juta.” Dua bulan dan 23 revisi kemudian, kamu sadar tidak pernah menanyakan aplikasinya punya berapa layar.",
      analogy: "Menyebut harga sebelum tahu isinya itu seperti tukang pijat yang pasang tarif sebelum tahu yang dipijat orang atau gajah.",
      sections: [
        {
          heading: "Tanya dulu, harga belakangan",
          body: "Lima pertanyaan ini mengubah obrolan dari “berapa?” jadi “apa yang mau dicapai?”.",
          list: [
            "Masalah apa yang ingin diselesaikan?",
            "Siapa yang akan memakainya?",
            "Bagaimana kita tahu ini berhasil?",
            "Kapan dibutuhkan, dan kenapa tanggal itu?",
            "Siapa yang memutuskan setuju?",
          ],
        },
        {
          heading: "Hitung dari waktu, lalu beri ruang",
          body: "Perkirakan hari kerja per bagian: riset, alur, tampilan, revisi, serah terima. Kalikan dengan tarif harianmu, lalu tambah cadangan 20 sampai 30%, karena selalu ada yang tidak terduga. Tarif harian bisa dihitung dari kebutuhan bulanan dibagi hari yang benar-benar bisa ditagih, yang biasanya jauh di bawah 22 hari.",
        },
        {
          heading: "Tulis batasnya",
          body: "Kesepakatan satu halaman menyelamatkan pertemanan.",
          list: [
            "Apa yang dikerjakan, misalnya 8 layar mobile.",
            "Apa yang tidak termasuk, misalnya logo dan kode.",
            "Berapa kali revisi, dan biaya revisi tambahan.",
            "Jadwal dan kapan masukan harus diberikan.",
            "Cara bayar, misalnya 50% di awal dan 50% sebelum file akhir.",
          ],
        },
        {
          heading: "Bilang tidak tanpa menutup pintu",
          body: "Permintaan tambahan itu wajar. Jawab dengan pilihan: “Bisa. Itu di luar kesepakatan awal, tambah 3 hari dan sekian rupiah. Atau kita tukar dengan halaman profil?” Klien yang baik akan menghargai kejelasannya.",
        },
        {
          heading: "Mencari klien pertama",
          body: "Mulai dari yang dekat: usaha keluarga, kampus, komunitas. Tawarkan memperbaiki satu masalah kecil yang terlihat, lengkap dengan contohnya. Satu proyek kecil yang selesai dengan rapi lebih mudah berbuah kenalan daripada seratus lamaran.",
        },
      ],
      steps: {
        title: "Menjawab “desain aplikasi berapa, Kak?”",
        items: [
          "Balas dengan minat: “Boleh cerita dulu, aplikasinya untuk siapa dan sekarang kendalanya apa?”",
          "Rangkum jawabannya jadi 3 kalimat, minta dia mengoreksi.",
          "Kirim penawaran satu halaman dengan dua pilihan: kecil (alur utama, 8 layar) dan lengkap (16 layar plus uji coba).",
          "Mulai bekerja setelah uang muka masuk dan kesepakatannya disetujui tertulis.",
        ],
      },
      takeaways: [
        "Tanya tujuannya sebelum menyebut angka.",
        "Tulis apa yang termasuk dan tidak termasuk.",
        "Jawab permintaan tambahan dengan pilihan, bukan dengan diam.",
      ],
      goodExample: "Penawaran satu halaman: masalahnya, isinya, batas revisi, jadwal, dan harga. Dua pihak tahu persis apa yang disepakati.",
      badExample: "Harga disebut lewat chat tanpa rincian. Revisi tidak ada batasnya, dan pembayarannya terus ditunda.",
      commonMistakes: [
        "Menyebut harga sebelum tahu isi pekerjaannya.",
        "Tidak menulis batas revisi.",
        "Mengirim file akhir sebelum lunas.",
        "Menerima semua permintaan karena sungkan.",
      ],
      designerMahal: "Designer mahal tidak menjual jumlah layar. Mereka menjual kepastian: masalahnya dipahami, prosesnya jelas, dan tidak ada kejutan.",
      miniDemo: {
        type: "none",
        title: "",
        description: "",
      },
      practice: [
        "Hitung tarif harianmu dari kebutuhan bulanan.",
        "Tulis penawaran satu halaman untuk usaha di dekatmu.",
        "Tulis balasan sopan untuk permintaan revisi ke-6.",
      ],
      checklist: [
        "Saya tahu masalah dan pemutusnya sebelum memberi harga.",
        "Ada daftar yang termasuk dan yang tidak.",
        "Batas revisi tertulis.",
        "Jadwal bayar disepakati sebelum mulai.",
      ],
      quiz: [
        {
          q: "Klien minta tambah 3 layar di tengah proyek. Respons terbaik?",
          options: [
            "Kerjakan diam-diam supaya klien senang",
            "Jelaskan tambahan waktu dan biayanya, atau tawarkan menukar isi",
            "Tolak mentah-mentah",
            "Berhenti membalas",
          ],
          answer: 1,
          explain: "Klien tetap memegang keputusan, dan batas kerjamu tetap jelas.",
        },
        {
          q: "Kenapa perlu cadangan waktu 20 sampai 30%?",
          options: [
            "Supaya terlihat mahal",
            "Untuk diskon",
            "Karena aturan pajak",
            "Selalu ada hal tak terduga, seperti masukan yang terlambat",
          ],
          answer: 3,
          explain: "Cadangan membuat jadwal tetap ditepati saat ada yang meleset.",
        },
        {
          q: "Pertanyaan mana yang paling penting diajukan pertama kali?",
          options: [
            "“Budget-nya berapa?”",
            "“Masalah apa yang ingin diselesaikan?”",
            "“Mau warna apa?”",
            "“Kapan bayarnya?”",
          ],
          answer: 1,
          explain: "Dari masalahnya, kamu bisa menentukan isi, waktu, dan baru harganya.",
        },
      ],
    },
  ],
  checklist: [
    "Bisa menyusun case study lengkap.",
    "Bisa menulis narasi proses yang jujur.",
    "Punya portfolio homepage terkurasi.",
    "Siap mempresentasikan karya saat interview.",
  ],
  project: {
    title: "Portfolio Internasional 3 Case Study",
    brief: "Bangun portfolio dengan 3 case study (SaaS dashboard, mobile app, conversion landing page), homepage, dan presentation deck.",
    deliverables: [
      "Case study SaaS dashboard.",
      "Case study mobile app.",
      "Case study conversion landing page.",
      "Portfolio homepage + presentation deck.",
    ],
  },
};
