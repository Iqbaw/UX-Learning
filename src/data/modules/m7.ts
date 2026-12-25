import type { Module } from "@/lib/types";

export const m7: Module = {
  id: "m7",
  slug: "design-system",
  title: "Design System",
  month: 7,
  level: "Mahir",
  tagline: "Bangun sekali, dipakai seluruh tim.",
  description: "Design system membuat satu tim berbicara dengan bahasa yang sama. Kamu belajar menyusun token, komponen, dokumentasi, sampai mode gelap dan banyak tema.",
  goal: "Kamu bisa membangun sistem kecil yang dipakai ulang oleh satu tim.",
  learningGoals: [
    "Memahami hubungan token, komponen, dan pola.",
    "Membangun component library inti dengan variant matrix.",
    "Mendokumentasikan komponen agar tim bisa memakainya.",
    "Menyusun governance dan naming convention.",
    "Membuat mode gelap dan banyak tema dari satu desain.",
  ],
  illustrationType: "designsystem",
  estimatedHours: 20,
  skills: ["designSystem", "visualUI", "accessibility"],
  lessons: [
    {
      id: "m7l1",
      title: "Dari Token ke Komponen: Menyusun Design System",
      objective: "Membangun sistem berlapis dari token sampai komponen yang konsisten.",
      estimatedMinutes: 28,
      hook: "Satu produk, sebelas versi tombol. Ada yang sudutnya 6, ada yang 8, ada yang birunya beda sehelai rambut. Tidak ada yang sengaja. Itu cuma hasil dari dua tahun tanpa aturan bersama.",
      analogy: "Design system itu seperti balok mainan. Ukurannya sudah disepakati, jadi balok mana pun pasti cocok satu sama lain. Kamu berpikir soal bentuk istananya, bukan soal cara menyambung baloknya.",
      sections: [
        {
          heading: "Tiga lapis dari bawah ke atas",
          body: "Lapis bawah adalah token: warna, jarak, sudut, ukuran huruf. Di atasnya komponen: tombol, kolom isian, kartu. Di atasnya lagi pola: form masuk, daftar produk, halaman kosong. Perubahan di bawah mengalir ke atas.",
        },
        {
          heading: "Dua jenis token",
          body: "Token dasar menyimpan nilai, misalnya hijau-600. Token peran menyebut tugas, misalnya aksi-utama, dan isinya menunjuk ke hijau-600. Komponen hanya boleh memakai token peran. Saat brand berubah, kamu cukup mengalihkan penunjuknya.",
        },
        {
          heading: "Peta varian",
          body: "Untuk tiap komponen, buat tabel kecil. Baris berisi jenisnya (utama, kedua, berbahaya), kolom berisi keadaannya (normal, ditekan, nonaktif, memproses). Isi setiap kotak. Kotak kosong di tabel itu adalah pertanyaan yang akan datang dari developer.",
        },
        {
          heading: "Mulai dari yang paling sering dipakai",
          body: "Jangan membangun 60 komponen sekaligus. Hitung mana yang paling sering muncul di produkmu, biasanya ini:",
          list: [
            "Tombol, kolom isian, pilihan.",
            "Kartu, dialog, pemberitahuan singkat.",
            "Tab, tabel, label status.",
          ],
        },
      ],
      steps: {
        title: "Merapikan sebelas tombol jadi satu",
        items: [
          "Kumpulkan semua tombol dari produk, jajarkan di satu halaman. Biasanya ini momen yang memalukan sekaligus melegakan.",
          "Kelompokkan menurut tugasnya. Ternyata cuma ada tiga: utama, kedua, berbahaya.",
          "Pilih satu ukuran sudut, dua tinggi, satu set token warna.",
          "Buat peta varian 3 x 4, isi semua kotak, lalu ganti tombol lama mulai dari layar yang paling ramai.",
        ],
      },
      takeaways: [
        "Token di bawah, komponen di tengah, pola di atas.",
        "Komponen memakai nama peran, bukan nilai mentah.",
        "Mulai dari komponen yang paling sering dipakai.",
      ],
      goodExample: "Button yang seluruh nilainya merujuk token dan punya variant matrix lengkap, sehingga semua state dan ukuran konsisten di seluruh produk.",
      badExample: "Banyak versi button dibuat manual dengan warna berbeda-beda, sehingga tampak mirip tapi tidak pernah benar-benar sama.",
      commonMistakes: [
        "Komponen menulis nilai mentah, bukan token.",
        "Variant tidak dipetakan sehingga ada kombinasi terlupa.",
        "Membuat terlalu banyak komponen sekaligus.",
        "Tidak ada satu sumber kebenaran.",
      ],
      designerMahal: "Designer mahal berpikir dalam sistem, bukan layar. Mereka membangun sekali agar tim bisa bergerak cepat tanpa kehilangan konsistensi.",
      miniDemo: {
        type: "buttonstate",
        title: "Lihat variant button",
        description: "Telusuri state komponen di Component State Simulator.",
      },
      practice: [
        "Bangun token: color, typography, spacing.",
        "Buat variant matrix untuk button dan input.",
        "Bangun 8 komponen inti yang merujuk token.",
      ],
      checklist: [
        "Komponen merujuk token, bukan nilai mentah.",
        "Variant matrix lengkap untuk komponen inti.",
        "Ada satu sumber kebenaran.",
        "Penamaan komponen konsisten.",
      ],
      quiz: [
        {
          q: "Tombol memakai token “hijau-600” langsung. Apa risikonya?",
          options: [
            "Warnanya jadi kurang kontras",
            "Tombolnya tidak bisa ditekan",
            "Tidak ada risiko",
            "Kalau brand berubah, setiap tombol harus diganti manual",
          ],
          answer: 3,
          explain: "Dengan token peran seperti aksi-utama, kamu cukup mengubah penunjuknya sekali.",
        },
        {
          q: "Di peta varian, kotak “berbahaya + memproses” masih kosong. Apa artinya?",
          options: [
            "Kombinasinya tidak mungkin terjadi",
            "Tabelnya kebesaran",
            "Ada keadaan yang belum dirancang dan akan ditanyakan",
            "Tombol berbahaya harus dihapus",
          ],
          answer: 2,
          explain: "Menghapus data butuh waktu, jadi keadaan memproses pasti terjadi. Lebih baik dirancang sekarang.",
        },
        {
          q: "Tim kecil baru mau mulai design system. Langkah pertama yang masuk akal?",
          options: [
            "Mendata komponen yang sudah ada dan paling sering dipakai",
            "Membuat 60 komponen lengkap",
            "Membeli template design system",
            "Membuat situs dokumentasinya dulu",
          ],
          answer: 0,
          explain: "Sistem yang baik merapikan kebutuhan nyata, bukan menebak kebutuhan masa depan.",
        },
      ],
    },
    {
      id: "m7l2",
      title: "Dokumentasi & Aturan Main yang Benar-benar Dipakai",
      objective: "Membuat design system yang hidup: terdokumentasi, terkelola, dan inklusif.",
      estimatedMinutes: 24,
      hook: "Tim sudah punya komponen tombol yang bagus. Tapi tidak ada yang tahu kapan memakai versi merah. Jadi tombol “Simpan” di satu halaman merah, dan di halaman lain merahnya untuk “Hapus”.",
      analogy: "Komponen tanpa dokumentasi seperti alat dapur tanpa label. Semua orang bisa memegangnya, tapi yang satu memakainya untuk memotong bawang, yang lain untuk membuka paket.",
      sections: [
        {
          heading: "Satu halaman per komponen",
          body: "Dokumentasi yang dibaca itu pendek. Lima hal ini cukup.",
          list: [
            "Untuk apa, dalam satu kalimat.",
            "Kapan dipakai, dan kapan jangan.",
            "Contoh benar dan contoh salah, berupa gambar.",
            "Pilihan yang tersedia (ukuran, keadaan).",
            "Catatan aksesibilitas.",
          ],
        },
        {
          heading: "Contoh salah lebih diingat",
          body: "Orang jarang membaca paragraf, tapi selalu melihat gambar. Tampilkan pemakaian yang salah bersebelahan dengan yang benar, beri satu kalimat alasan. Itu mencegah lebih banyak kesalahan daripada tiga halaman teori.",
        },
        {
          heading: "Siapa yang boleh mengubah?",
          body: "Tanpa aturan, sistem melebar sendiri. Buat jalurnya sederhana: usulkan, dibahas mingguan, dicoba di satu produk, baru masuk sistem. Yang penting ada satu orang yang bertanggung jawab memutuskan.",
        },
        {
          heading: "Aksesibilitas dititipkan ke komponen",
          body: "Kalau tombol di sistem sudah punya kontras cukup, tanda fokus, dan area sentuh besar, semua layar yang memakainya ikut aman. Satu perbaikan di sini sama dengan ratusan perbaikan di layar.",
        },
      ],
      steps: {
        title: "Menulis dokumentasi tombol dalam 20 menit",
        items: [
          "Satu kalimat: “Tombol menjalankan aksi. Untuk pindah halaman, pakai tautan.”",
          "Tulis kapan jangan: “Jangan memakai dua tombol utama dalam satu layar.”",
          "Tempel dua gambar: benar (satu utama, satu kedua) dan salah (dua utama).",
          "Tunjukkan ke satu developer. Kalau dia masih bertanya, jawabannya masuk ke dokumentasi.",
        ],
      },
      takeaways: [
        "Pendek dan bergambar lebih sering dibaca.",
        "Tulis juga kapan tidak dipakai.",
        "Harus ada satu orang yang memutuskan perubahan.",
      ],
      goodExample: "Halaman tombol berisi kegunaan, contoh benar dan salah, serta pilihannya. Orang langsung bisa memakainya.",
      badExample: "Komponen tanpa dokumentasi, penamaan acak, dan tidak ada aturan kontribusi. Setiap orang membuat versinya sendiri.",
      commonMistakes: [
        "Tidak mendokumentasikan kapan komponen dipakai.",
        "Tidak ada governance sehingga sistem melebar liar.",
        "Penamaan tidak konsisten.",
        "Aksesibilitas dipikir belakangan.",
      ],
      designerMahal: "Designer mahal menulis dokumentasi sebagaimana ia menulis desain: untuk membantu orang lain sukses, bukan untuk pamer.",
      miniDemo: {
        type: "none",
        title: "Tulis doc komponen",
        description: "Buat halaman do & don't untuk satu komponen.",
      },
      practice: [
        "Tulis dokumentasi untuk 3 komponen inti.",
        "Tetapkan naming convention sistem.",
        "Audit aksesibilitas pada button dan input.",
      ],
      checklist: [
        "Setiap komponen terdokumentasi do & don't.",
        "Ada aturan governance dan kontribusi.",
        "Naming convention konsisten.",
        "Aksesibilitas dibangun ke dalam komponen.",
      ],
      quiz: [
        {
          q: "Bagian dokumentasi mana yang paling sering mencegah salah pakai?",
          options: [
            "Sejarah versi komponen",
            "Daftar nama pembuatnya",
            "Contoh benar dan salah yang bersebelahan",
            "Penjelasan teori warna",
          ],
          answer: 2,
          explain: "Gambar perbandingan dipahami dalam dua detik.",
        },
        {
          q: "Setiap tim bebas menambah komponen langsung ke sistem. Apa yang terjadi setahun kemudian?",
          options: [
            "Banyak komponen kembar yang sedikit berbeda",
            "Sistemnya jadi lebih lengkap dan rapi",
            "Tidak ada perubahan",
            "Dokumentasinya terisi sendiri",
          ],
          answer: 0,
          explain: "Tanpa pintu masuk yang dijaga, sistem kembali jadi kumpulan versi masing-masing.",
        },
        {
          q: "Di mana tempat paling hemat untuk memperbaiki tanda fokus yang hilang?",
          options: [
            "Di tiap halaman satu per satu",
            "Di dokumentasi saja",
            "Di panduan pengguna",
            "Di komponen dalam design system",
          ],
          answer: 3,
          explain: "Sekali diperbaiki di komponen, semua layar yang memakainya ikut benar.",
        },
      ],
    },
    {
      id: "m7l3",
      title: "Mode Gelap & Banyak Tema dari Satu Desain",
      objective: "Membuat satu desain yang bisa berganti tema tanpa digambar ulang.",
      estimatedMinutes: 24,
      hook: "Kamu membalik semua warna supaya jadi mode gelap. Putih jadi hitam pekat, hitam jadi putih menyala, dan foto orangnya seperti hasil rontgen.",
      analogy: "Mode gelap itu seperti panggung teater di malam hari. Kamu tidak mengecat ulang panggungnya. Kamu mengganti lampunya, dan mengatur supaya aktor utamanya tetap paling terang.",
      sections: [
        {
          heading: "Mode gelap bukan warna yang dibalik",
          body: "Di mode terang, benda yang lebih dekat biasanya ditandai bayangan. Di latar gelap, bayangan nyaris tidak kelihatan. Gantinya: permukaan yang lebih dekat dibuat sedikit lebih terang. Latar paling gelap, kartu agak terang, dialog lebih terang lagi.",
        },
        {
          heading: "Hindari hitam pekat dan putih murni",
          body: "Teks putih murni di atas hitam pekat terasa menyilaukan, dan bagi sebagian orang hurufnya seperti berbayang. Pakai abu-abu sangat gelap untuk latar dan putih yang sedikit diredupkan untuk teks. Kontrasnya tetap tinggi, tapi lebih nyaman.",
        },
        {
          heading: "Token peran yang bekerja",
          body: "Komponen menyebut latar-kartu, teks-utama, dan garis. Tema mengisi nilainya. Desainmu tidak perlu tahu sedang gelap atau terang.",
          list: [
            "latar-halaman: #ECEEF1 di terang, #131418 di gelap.",
            "latar-kartu: putih di terang, #1D1F25 di gelap.",
            "teks-utama: #15161A di terang, #F2F3F5 di gelap.",
          ],
        },
        {
          heading: "Satu desain, banyak brand",
          body: "Cara yang sama berlaku untuk banyak brand. Perusahaan dengan tiga merek bisa memakai komponen yang sama, dan tiap merek mengisi token warna, sudut, dan hurufnya sendiri. Kamu merancang sekali, lalu berganti baju tiga kali.",
        },
      ],
      steps: {
        title: "Membuat mode gelap untuk kartu profil",
        items: [
          "Daftar perannya: latar halaman, latar kartu, teks utama, teks redup, garis, aksi utama.",
          "Isi nilai gelapnya. Kartu harus sedikit lebih terang daripada halaman.",
          "Turunkan kejenuhan warna utama sedikit kalau terasa menyala, lalu cek kontras teks di atasnya.",
          "Coba di kamar gelap dan di bawah matahari. Dua-duanya, sungguhan.",
        ],
      },
      takeaways: [
        "Di mode gelap, yang lebih dekat dibuat lebih terang.",
        "Hindari hitam pekat dengan putih murni.",
        "Komponen menyebut peran, tema mengisi nilainya.",
      ],
      goodExample: "Latar abu-abu sangat gelap, kartu sedikit lebih terang, teks putih yang diredupkan. Lapisannya jelas dan nyaman di mata.",
      badExample: "Semua warna dibalik begitu saja. Hitam pekat bertemu putih menyala, kartunya menyatu dengan latar, dan tombolnya terlalu silau.",
      commonMistakes: [
        "Membalik semua warna secara otomatis.",
        "Mengandalkan bayangan untuk memisahkan lapisan.",
        "Lupa mengecek kontras teks redup di mode gelap.",
        "Memakai logo atau ilustrasi gelap di atas latar gelap.",
      ],
      designerMahal: "Designer mahal merancang peran, bukan warna. Jadi saat ada permintaan tema keempat, mereka mengisi satu kolom tabel, bukan menggambar ulang 80 layar.",
      miniDemo: {
        type: "contrast",
        title: "Uji warna di latar gelap",
        description: "Pasang latar gelap, lalu cari warna teks yang nyaman dan tetap lolos kontras.",
      },
      practice: [
        "Buat tabel token 8 peran dengan nilai terang dan gelap.",
        "Ubah satu layar terang jadi gelap hanya dengan mengganti token.",
        "Buat dua tema brand berbeda untuk satu kartu yang sama.",
      ],
      checklist: [
        "Kartu dan latar bisa dibedakan di mode gelap.",
        "Kontras teks lolos di kedua mode.",
        "Tidak ada nilai warna mentah di komponen.",
        "Gambar dan ikon tetap terlihat di kedua mode.",
      ],
      quiz: [
        {
          q: "Di mode gelap, dialog di atas halaman tidak kelihatan batasnya. Perbaikan paling pas?",
          options: [
            "Tambah bayangan hitam yang lebih tebal",
            "Buat latar dialog sedikit lebih terang daripada halaman",
            "Buat dialognya hitam pekat",
            "Hapus latar gelapnya",
          ],
          answer: 1,
          explain: "Bayangan hampir tak terlihat di latar gelap. Terang-gelap permukaanlah yang menunjukkan lapisan.",
        },
        {
          q: "Kenapa komponen sebaiknya memakai “latar-kartu”, bukan “putih”?",
          options: [
            "Karena lebih pendek ditulis",
            "Karena putih tidak didukung",
            "Karena lebih cepat dimuat",
            "Karena nilainya bisa berganti sesuai tema",
          ],
          answer: 3,
          explain: "Nama peran tetap benar di tema mana pun.",
        },
        {
          q: "Teks putih murni di atas hitam pekat punya kontras tertinggi. Kenapa sering dihindari untuk bacaan panjang?",
          options: [
            "Melanggar WCAG",
            "Terasa menyilaukan dan bisa tampak berbayang bagi sebagian orang",
            "Tidak bisa dicetak",
            "Kontrasnya kurang",
          ],
          answer: 1,
          explain: "Kontrasnya lolos, tapi kenyamanan membaca itu soal lain.",
        },
      ],
    },
  ],
  checklist: [
    "Memahami piramida token-komponen-pola.",
    "Bisa membuat variant matrix.",
    "Bisa mendokumentasikan komponen.",
    "Membangun aksesibilitas ke dalam sistem.",
  ],
  project: {
    title: "Mini Design System",
    brief: "Bangun design system mini lengkap dengan token, komponen inti, variant matrix, dan dokumentasi do & don't.",
    deliverables: [
      "Token: color, typography, spacing.",
      "Komponen inti (button, input, select, checkbox, radio, card, modal, toast, navbar, sidebar, table).",
      "Variant matrix tiap komponen.",
      "Dokumentasi do & don't + catatan aksesibilitas.",
    ],
  },
};
