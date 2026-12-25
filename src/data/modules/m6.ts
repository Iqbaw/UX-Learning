import type { Module } from "@/lib/types";

export const m6: Module = {
  id: "m6",
  slug: "responsive-web-dashboard",
  title: "Responsive Web & Dashboard",
  month: 6,
  level: "Intermediate",
  tagline: "Satu isi, enak dibaca di semua ukuran layar.",
  description: "Dari ponsel sampai layar lebar. Kamu belajar menata ulang isi di tiap ukuran, membuat tabel yang enak dibaca, dan menyusun landing page yang menjawab keraguan pengunjung.",
  goal: "Kamu bisa merancang dashboard dan landing page yang bekerja di semua ukuran layar.",
  learningGoals: [
    "Mendesain layout yang adaptif di mobile, tablet, dan desktop.",
    "Menyusun anatomi dashboard yang mudah dipindai.",
    "Merancang data table dan filter yang nyaman.",
    "Membuat halaman settings dan billing yang jelas.",
    "Menyusun landing page dengan satu ajakan yang jelas.",
  ],
  illustrationType: "dashboard",
  estimatedHours: 20,
  skills: ["visualUI", "uxThinking", "designSystem"],
  lessons: [
    {
      id: "m6l1",
      title: "Breakpoint: Menata Ulang, Bukan Mengecilkan",
      objective: "Merancang satu desain yang bekerja mulus dari layar kecil sampai besar.",
      estimatedMinutes: 24,
      hook: "Kamu buka situs sekolah di ponsel. Seluruh halamannya muncul, lengkap, seukuran perangko. Kamu cubit, geser, cubit lagi. Informasinya ada, tapi tidak bisa dibaca.",
      analogy: "Desain responsif itu seperti air. Dituang ke gelas jadi bentuk gelas, dituang ke mangkuk jadi bentuk mangkuk. Airnya sama. Yang salah adalah memaksa gelas masuk ke dalam mangkuk.",
      sections: [
        {
          heading: "Mulai dari yang sempit",
          body: "Layar kecil memaksamu menjawab pertanyaan sulit: apa yang paling penting? Kalau jawabannya sudah ada, memperluas ke layar besar jadi mudah. Sebaliknya, memadatkan layar besar ke layar kecil selalu berakhir dengan mengorbankan sesuatu.",
        },
        {
          heading: "Cukup tiga ukuran",
          body: "Kamu tidak perlu satu desain untuk tiap merek ponsel. Biasanya tiga cukup.",
          list: [
            "Di bawah 640px: satu kolom.",
            "640 sampai 1024px: dua kolom, menu samping diciutkan.",
            "Di atas 1024px: beberapa kolom dan menu samping penuh.",
          ],
        },
        {
          heading: "Isi yang berubah bentuk",
          body: "Tata ulang berarti bentuknya boleh berganti. Menu samping jadi menu bawah. Tabel jadi tumpukan kartu. Empat angka sebaris jadi dua baris. Tanyakan: di ukuran ini, apa cara paling enak membaca isi yang sama?",
        },
        {
          heading: "Susunan dashboard yang mudah dibaca",
          body: "Letakkan dari ringkas ke rinci: angka penting di atas, grafik di tengah, tabel di bawah. Orang yang buru-buru cukup melihat bagian atas. Orang yang butuh detail tinggal menggulir.",
        },
      ],
      steps: {
        title: "Mengubah dashboard penjualan untuk ponsel",
        items: [
          "Tulis urutan pentingnya: penjualan hari ini, pesanan yang belum dikirim, grafik minggu ini, daftar transaksi.",
          "Tumpuk jadi satu kolom sesuai urutan itu.",
          "Ubah tabel jadi kartu: nama pembeli dan jumlah di atas, tanggal dan status di bawah.",
          "Tarik lebar jendela pelan-pelan dari 320 sampai 1440. Di titik yang mulai jelek, di situlah breakpoint-mu.",
        ],
      },
      takeaways: [
        "Mulai dari layar sempit supaya prioritasnya jelas.",
        "Bentuk boleh berubah, isi penting tetap ada.",
        "Pasang breakpoint di titik desainnya mulai rusak.",
      ],
      goodExample: "Dashboard yang di desktop punya sidebar dan 4 kartu metrik sebaris, lalu di mobile sidebar jadi drawer dan kartu menumpuk satu kolom.",
      badExample: "Dashboard desktop yang di mobile hanya diperkecil sehingga teks mungil dan tabel harus digeser ke samping terus-menerus.",
      commonMistakes: [
        "Menganggap responsif = mengecilkan desktop.",
        "Terlalu banyak breakpoint sehingga sulit dirawat.",
        "Tabel tidak diadaptasi untuk layar kecil.",
        "Tidak ada hierarki ringkasan ke detail.",
      ],
      designerMahal: "Designer mahal merancang sistem layout, bukan tiga gambar terpisah. Mereka memastikan desain bernapas di setiap ukuran layar.",
      miniDemo: {
        type: "wireframe",
        title: "Susun layout dashboard",
        description: "Coba menyusun blok dashboard di Wireframe Builder.",
      },
      practice: [
        "Desain 1 halaman di 3 ukuran: mobile, tablet, desktop.",
        "Ubah satu tabel menjadi tampilan kartu untuk mobile.",
        "Susun anatomi dashboard dari ringkasan ke detail.",
      ],
      checklist: [
        "Desain dimulai mobile-first.",
        "Elemen reflow, bukan sekadar mengecil.",
        "Tabel beradaptasi untuk layar kecil.",
        "Ada alur ringkasan menuju detail.",
      ],
      quiz: [
        {
          q: "Tabel 7 kolom harus tampil di ponsel. Pilihan paling enak dibaca?",
          options: [
            "Mengecilkan huruf sampai semua kolom muat",
            "Menampilkan gambar tabelnya",
            "Setiap baris jadi kartu dengan 2 atau 3 info terpenting",
            "Menyembunyikan tabelnya di ponsel",
          ],
          answer: 2,
          explain: "Isinya sama, bentuknya berubah. Detail lain bisa dibuka lewat ketukan.",
        },
        {
          q: "Di mana sebaiknya kamu menaruh breakpoint?",
          options: [
            "Di lebar saat tata letaknya mulai terasa rusak",
            "Di lebar setiap ponsel yang populer",
            "Setiap 100px",
            "Hanya di 1024px",
          ],
          answer: 0,
          explain: "Isi yang menentukan titiknya. Merek ponsel terus berganti.",
        },
        {
          q: "Kenapa mulai dari layar kecil membantu?",
          options: [
            "Layar kecil lebih cepat digambar",
            "Semua orang sudah tidak memakai laptop",
            "Ukuran filenya lebih kecil",
            "Kamu terpaksa memilih yang paling penting",
          ],
          answer: 3,
          explain: "Ruang yang sempit adalah penyaring prioritas yang bagus.",
        },
      ],
    },
    {
      id: "m6l2",
      title: "Tabel, Filter & Halaman Langganan",
      objective: "Menyajikan data padat agar tetap mudah dibaca dan dikelola.",
      estimatedMinutes: 26,
      hook: "Bagian keuangan membuka 300 transaksi untuk mencari satu yang salah. Kalau angkanya rata kiri dan tiap baris punya enam tombol, mencarinya bisa sampai sore.",
      analogy: "Tabel yang baik seperti rak buku yang rapi. Kamu tidak membaca semua judul, matamu meluncur mengikuti garisnya lalu berhenti di yang dicari.",
      sections: [
        {
          heading: "Bikin mata mudah meluncur",
          body: "Beberapa kebiasaan kecil membuat tabel jauh lebih mudah dibaca.",
          list: [
            "Teks rata kiri, angka rata kanan, supaya satuan dan ribuannya sejajar.",
            "Judul kolom tetap terlihat saat digulir.",
            "Baris cukup tinggi, sekitar 44 sampai 56px.",
            "Garis tipis antar baris sudah cukup, tidak perlu kotak di mana-mana.",
          ],
        },
        {
          heading: "Aksi yang tidak berisik",
          body: "Kalau setiap baris punya enam tombol, tabelmu jadi dinding tombol. Tampilkan satu aksi utama, sisanya di menu titik tiga. Untuk mengubah banyak baris sekaligus, munculkan aksinya setelah ada yang dicentang.",
        },
        {
          heading: "Filter yang terlihat",
          body: "Orang sering lupa sedang memakai filter, lalu mengira datanya hilang. Tampilkan filter aktif sebagai chip di atas tabel, lengkap dengan tombol hapusnya. Pilih juga bawaan yang masuk akal, misalnya “30 hari terakhir”.",
        },
        {
          heading: "Pilih grafik dari pertanyaannya",
          body: "Perubahan dari waktu ke waktu pakai garis. Membandingkan beberapa hal pakai batang. Satu angka yang penting cukup ditulis besar, ditambah pembandingnya: naik 12% dari minggu lalu.",
        },
        {
          heading: "Halaman langganan harus jujur",
          body: "Tulis paket sekarang, harga, dan tanggal tagihan berikutnya di bagian atas. Tombol ubah dan berhenti harus sama mudahnya ditemukan. Orang yang bisa pergi dengan tenang lebih mungkin kembali.",
        },
      ],
      steps: {
        title: "Memperbaiki tabel transaksi",
        items: [
          "Ratakan kolom jumlah ke kanan, samakan jumlah desimalnya.",
          "Pindahkan lima dari enam tombol ke menu titik tiga. Sisakan “Lihat”.",
          "Tambahkan tiga filter: tanggal, status, dan cara bayar. Tampilkan yang aktif sebagai chip.",
          "Rancang keadaan kosong: “Tidak ada transaksi gagal minggu ini”, bukan tabel kosong.",
        ],
      },
      takeaways: [
        "Angka rata kanan, teks rata kiri.",
        "Satu aksi terlihat, sisanya disimpan.",
        "Filter aktif harus selalu terlihat.",
      ],
      goodExample: "Tabel transaksi dengan filter chip aktif, angka rata kanan, dan kartu metrik di atas yang menunjukkan total beserta perubahan persen.",
      badExample: "Tabel tanpa header jelas, angka rata kiri, 8 tombol aksi di tiap baris, dan tidak ada cara memfilter data.",
      commonMistakes: [
        "Angka tidak rata kanan sehingga sulit dibandingkan.",
        "Terlalu banyak aksi per baris.",
        "Tidak ada empty/loading state untuk tabel.",
        "Halaman billing membingungkan dan tidak transparan.",
      ],
      designerMahal: "Designer mahal membuat data padat terasa ringan. Mereka tahu kejelasan lebih bernilai daripada kepadatan informasi.",
      miniDemo: {
        type: "spacing",
        title: "Rapikan spasi tabel",
        description: "Eksperimen padding baris agar tabel mudah dipindai.",
      },
      practice: [
        "Desain data table lengkap dengan filter dan empty state.",
        "Buat 3 kartu metrik dengan indikator perubahan.",
        "Rancang halaman settings dan billing yang jelas.",
      ],
      checklist: [
        "Tabel punya header jelas dan angka rata kanan.",
        "Ada filter dan search yang membantu.",
        "Tabel punya empty dan loading state.",
        "Settings dan billing rapi serta transparan.",
      ],
      quiz: [
        {
          q: "Kenapa kolom jumlah uang sebaiknya rata kanan?",
          options: [
            "Supaya terlihat simetris",
            "Ribuan dan satuannya sejajar, jadi mudah dibandingkan",
            "Karena uang ditulis terakhir",
            "Agar tabelnya lebih sempit",
          ],
          answer: 1,
          explain: "Saat digitnya sejajar, angka yang lebih besar langsung terlihat lebih panjang.",
        },
        {
          q: "Pengguna melapor, “Data saya hilang!” Ternyata filternya masih aktif. Perbaikannya?",
          options: [
            "Hapus fitur filter",
            "Tambah halaman bantuan",
            "Kirim email penjelasan",
            "Tampilkan filter aktif sebagai chip yang bisa dihapus di atas tabel",
          ],
          answer: 3,
          explain: "Keadaan sistem harus terlihat di tempat kejadian.",
        },
        {
          q: "Kamu ingin menunjukkan penjualan naik atau turun selama 6 bulan. Pakai apa?",
          options: ["Diagram lingkaran", "Grafik garis", "Enam kartu angka", "Tabel 180 baris"],
          answer: 1,
          explain: "Garis paling mudah menunjukkan perubahan sepanjang waktu.",
        },
      ],
    },
    {
      id: "m6l3",
      title: "Landing Page: Satu Halaman, Satu Ajakan",
      objective: "Menyusun halaman yang menjawab keraguan pengunjung secara berurutan sampai mereka siap bertindak.",
      estimatedMinutes: 28,
      hook: "Kamu klik iklan sepatu dan mendarat di halaman bertuliskan “Solusi Inovatif untuk Langkah Masa Depan”. Ini jual sepatu atau tangga? Kamu tutup.",
      analogy: "Landing page itu penjual yang baik di toko. Dia menyapa, bilang ini apa, menunjukkan barangnya, menjawab keraguanmu satu per satu, baru bertanya, “Mau yang ukuran berapa?”",
      sections: [
        {
          heading: "Bagian pertama: jawab tiga pertanyaan",
          body: "Begitu halaman terbuka, orang ingin tahu: ini apa, buat siapa, dan aku harus ngapain? Judul menjawab yang pertama dan kedua, tombol menjawab yang ketiga. Coba baca judulmu ke orang lain. Kalau dia bertanya “maksudnya?”, tulis ulang.",
        },
        {
          heading: "Susun menurut keraguan",
          body: "Urutan bagian mengikuti urutan pertanyaan di kepala pengunjung.",
          list: [
            "Ini apa? Judul dan gambar produknya.",
            "Memangnya berguna buatku? Masalah dan manfaatnya.",
            "Cara kerjanya bagaimana? Tiga langkah.",
            "Bisa dipercaya? Bukti yang nyata.",
            "Kalau tidak cocok? Jaminan dan pertanyaan umum.",
            "Oke, aku mau. Tombolnya lagi.",
          ],
        },
        {
          heading: "Satu ajakan, diulang",
          body: "Halaman dengan lima ajakan berbeda membuat orang memilih yang keenam: pergi. Tentukan satu aksi utama dan ulangi di beberapa tempat dengan kata yang sama. Aksi kedua boleh ada, tapi tampilannya lebih pelan.",
        },
        {
          heading: "Bukti harus sungguhan",
          body: "Testimoni karangan dan angka palsu bukan cuma tidak jujur, tapi juga mudah ketahuan. Belum punya testimoni? Tunjukkan produknya bekerja, jelaskan prosesnya, atau tampilkan contoh hasil. Itu lebih meyakinkan daripada pujian dari orang tanpa nama.",
        },
      ],
      steps: {
        title: "Menulis landing page jasa cuci sepatu",
        items: [
          "Judul: “Sepatu putihmu bersih lagi dalam 2 hari.” Bukan “Shoe care terpercaya”.",
          "Di bawahnya: “Kami jemput dan antar di Bandung. Mulai Rp35.000.” Tombol: “Jadwalkan jemput”.",
          "Tunjukkan foto sebelum dan sesudah dari sepatu yang benar-benar dicuci.",
          "Jawab keraguan terbesar: “Kalau rusak bagaimana?” Tulis kebijakan gantinya dengan jelas, lalu ulangi tombolnya.",
        ],
      },
      takeaways: [
        "Judul harus menjawab: ini apa dan buat siapa.",
        "Urutkan bagian menurut keraguan pengunjung.",
        "Satu ajakan utama, diulang dengan kata yang sama.",
      ],
      goodExample: "Judulnya menyebut hasil yang didapat, gambarnya menunjukkan produknya, dan ada satu tombol yang jelas.",
      badExample: "Judulnya “Solusi Inovatif Masa Depan”, gambarnya abstrak, dan ada empat tombol yang sama kuat.",
      commonMistakes: [
        "Judul yang terdengar hebat tapi tidak menjelaskan apa-apa.",
        "Terlalu banyak ajakan yang bersaing.",
        "Memakai testimoni atau angka karangan.",
        "Menyembunyikan harga sampai akhir.",
      ],
      designerMahal: "Designer mahal menulis kalimatnya dulu, baru menggambar halamannya. Kalau ceritanya sudah meyakinkan dalam teks polos, desain tinggal membuatnya mudah dibaca.",
      miniDemo: {
        type: "wireframe",
        title: "Susun landing page-mu",
        description: "Coba urutan yang berbeda, lalu baca dari atas seolah kamu baru pertama datang.",
      },
      practice: [
        "Tulis ulang judul 3 situs supaya langsung jelas menjual apa.",
        "Susun kerangka landing page 6 bagian untuk usaha kecil di dekatmu.",
        "Minta satu orang melihat halamanmu 5 detik, lalu tanyakan: ini jual apa?",
      ],
      checklist: [
        "Orang tahu ini apa dalam 5 detik.",
        "Hanya ada satu ajakan utama.",
        "Semua bukti sungguhan.",
        "Keraguan terbesar dijawab sebelum tombol terakhir.",
      ],
      quiz: [
        {
          q: "Mana judul terbaik untuk aplikasi pencatat utang warung?",
          options: [
            "“Catat utang pelanggan, tagih tanpa sungkan.”",
            "“Solusi Finansial Digital Terdepan”",
            "“Selamat datang di website kami”",
            "“Revolusi Pembukuan 4.0”",
          ],
          answer: 0,
          explain: "Orang langsung tahu gunanya, dan rasa sungkan menagih itu masalah nyata pemilik warung.",
        },
        {
          q: "Produkmu baru dan belum punya testimoni. Apa yang ditaruh di bagian bukti?",
          options: [
            "Testimoni contoh dulu, nanti diganti",
            "Logo perusahaan besar",
            "Contoh hasil nyata atau demo produknya",
            "Angka “10.000+ pengguna”",
          ],
          answer: 2,
          explain: "Bukti palsu merusak kepercayaan. Memperlihatkan produknya bekerja itu jujur dan kuat.",
        },
        {
          q: "Halaman punya tombol Beli, Unduh, Ikuti, dan Hubungi, semuanya sama mencolok. Apa yang dilakukan?",
          options: [
            "Beri warna berbeda di tiap tombol",
            "Pilih satu yang utama, pelankan yang lain",
            "Tambah animasi ke semuanya",
            "Kecilkan semuanya",
          ],
          answer: 1,
          explain: "Orang butuh tahu langkah berikutnya, bukan daftar pilihan.",
        },
      ],
    },
  ],
  checklist: [
    "Bisa membuat layout adaptif 3 breakpoint.",
    "Memahami anatomi dashboard.",
    "Bisa mendesain data table dan filter yang nyaman.",
    "Bisa merancang settings dan billing yang jelas.",
  ],
  project: {
    title: "Dashboard SaaS Lengkap",
    brief: "Desain dashboard SaaS: login, overview, data table, detail, settings, billing, plus empty/error state dan versi mobile.",
    deliverables: [
      "Login & overview.",
      "Data table + detail page.",
      "Settings & billing.",
      "Empty/error state + versi mobile.",
    ],
  },
};
