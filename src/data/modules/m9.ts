import type { Module } from "@/lib/types";

export const m9: Module = {
  id: "m9",
  slug: "product-thinking",
  title: "Product Thinking & Business UX",
  month: 9,
  level: "Mahir",
  tagline: "Bicara dengan angka, tetap jujur ke pengguna.",
  description: "Desain juga soal keputusan bisnis. Kamu belajar menemukan kebocoran, merancang halaman harga, menguji dugaan, dan menolak pola yang menipu.",
  goal: "Kamu bisa menghubungkan keputusan desain dengan angka, tanpa menipu penggunanya.",
  learningGoals: [
    "Membaca funnel dan menemukan titik bocor.",
    "Memahami activation, retention, dan churn.",
    "Mengaitkan keputusan desain dengan metrik.",
    "Memprioritaskan ide dengan impact vs effort.",
    "Mengenali dark pattern dan menawarkan penggantinya.",
  ],
  illustrationType: "funnel",
  estimatedHours: 18,
  skills: ["productThinking", "uxThinking"],
  lessons: [
    {
      id: "m9l1",
      title: "Corong, Aktivasi & Retensi: Di Mana Orang Pergi?",
      objective: "Memahami perjalanan user sebagai corong yang bisa diukur dan diperbaiki.",
      estimatedMinutes: 26,
      hook: "Seribu orang membuka aplikasimu. Dua belas yang membeli. Sebelum mendesain ulang semuanya, ada satu pertanyaan yang lebih murah: mereka berhenti di langkah mana?",
      analogy: "Funnel itu seperti selang air yang bocor di beberapa tempat. Membuka keran lebih besar (memasang iklan) cuma membuat bocornya lebih deras. Cari lubang terbesarnya dulu.",
      sections: [
        {
          heading: "Hitung orang di setiap langkah",
          body: "Tulis langkahnya berurutan dan jumlah orang di tiap langkah. Misalnya: buka 1.000, daftar 400, pilih barang 320, bayar 60. Penurunan paling tajam ada dari pilih barang ke bayar. Di sanalah kamu bekerja, bukan di beranda.",
        },
        {
          heading: "Aktivasi: saat orang bilang “oh, gini gunanya”",
          body: "Mendaftar belum berarti merasakan manfaat. Untuk aplikasi catatan keuangan, momennya mungkin saat pertama kali melihat total pengeluaran seminggu. Cari momen itu, lalu buang semua yang menghalangi jalannya.",
        },
        {
          heading: "Retensi mengalahkan pendaftaran",
          body: "Retensi adalah berapa banyak orang yang kembali. Kalau 100 orang datang dan 95 pergi, kamu menuang air ke ember bolong. Orang kembali karena produknya berguna lagi, bukan karena notifikasinya banyak.",
        },
        {
          heading: "Satu angka penunjuk arah",
          body: "North Star Metric adalah satu angka yang naik saat pengguna benar-benar terbantu.",
          list: [
            "Aplikasi musik: menit mendengarkan.",
            "Aplikasi travel: perjalanan yang selesai.",
            "Aplikasi belajar: pelajaran yang diselesaikan.",
            "Bukan: jumlah unduhan.",
          ],
        },
      ],
      steps: {
        title: "Menemukan kebocoran di toko online",
        items: [
          "Gambar lima langkah dari lihat produk sampai bayar, isi angkanya.",
          "Hitung persentase yang lanjut di tiap langkah. Yang terendah: isi alamat ke pilih pembayaran, cuma 35%.",
          "Tonton 5 orang melewati langkah itu. Ternyata ongkir baru muncul di sana.",
          "Tampilkan ongkir lebih awal, lalu bandingkan angkanya dua minggu kemudian.",
        ],
      },
      takeaways: [
        "Cari langkah dengan kebocoran terbesar sebelum mendesain.",
        "Aktivasi adalah saat orang pertama kali merasakan manfaat.",
        "Angka memberi tahu di mana, pengguna memberi tahu kenapa.",
      ],
      goodExample: "Corong diberi angka di tiap langkah. Kebocoran terbesar ada di verifikasi, jadi tim tahu persis harus memperbaiki yang mana.",
      badExample: "Semua halaman didesain ulang karena “kurang modern”, tanpa tahu di langkah mana orang sebenarnya berhenti.",
      commonMistakes: [
        "Mengubah desain tanpa tahu titik bocor funnel.",
        "Fokus akuisisi tapi mengabaikan retention.",
        "Tidak punya metrik untuk menilai keberhasilan.",
        "Mengukur kesuksesan dari estetika saja.",
      ],
      designerMahal: "Designer mahal bisa menjawab: 'Desain ini membantu metrik apa?' Mereka berbicara bahasa bisnis tanpa kehilangan empati pada user.",
      miniDemo: {
        type: "userflow",
        title: "Petakan funnel",
        description: "Gunakan flow builder untuk menggambar tahapan funnel.",
      },
      practice: [
        "Analisis funnel 1 produk SaaS dan tandai titik bocor.",
        "Tentukan kandidat North Star Metric sebuah produk.",
        "Buat rekomendasi redesign onboarding untuk activation.",
      ],
      checklist: [
        "Bisa menggambar funnel produk.",
        "Memahami activation dan momen nilai.",
        "Bisa membedakan retention dan churn.",
        "Keputusan desain dikaitkan ke metrik.",
      ],
      quiz: [
        {
          q: "Buka 1.000, daftar 700, isi profil 180, beli 150. Mulai dari mana?",
          options: ["Beranda", "Halaman pembelian", "Langkah isi profil", "Iklan"],
          answer: 2,
          explain: "Dari 700 tinggal 180. Itu penurunan paling tajam.",
        },
        {
          q: "Mana aktivasi yang paling masuk akal untuk aplikasi kirim uang?",
          options: [
            "Berhasil mengirim uang pertama kali",
            "Memasang aplikasi",
            "Mengganti foto profil",
            "Menyalakan notifikasi",
          ],
          answer: 0,
          explain: "Itulah saat orang merasakan janji utamanya.",
        },
        {
          q: "Data menunjukkan orang berhenti di langkah 3. Apa yang belum kamu tahu?",
          options: [
            "Tidak ada, langsung desain ulang",
            "Jumlah langkahnya",
            "Warna tombol yang benar",
            "Alasannya, jadi perlu melihat orang mencobanya",
          ],
          answer: 3,
          explain: "Angka menunjuk tempat. Alasannya ditemukan dengan mengamati dan bertanya.",
        },
      ],
    },
    {
      id: "m9l2",
      title: "Halaman Harga & Uji A/B",
      objective: "Mendesain keputusan komersial dan menguji ide secara terukur.",
      estimatedMinutes: 24,
      hook: "Tiga paket: Basic, Pro, Ultimate Plus. Dua puluh baris fitur dengan centang di sana-sini. Kamu cuma mau tahu satu hal: aku cocoknya yang mana?",
      analogy: "Halaman harga yang baik seperti penjual kopi yang bertanya, “Suka yang manis atau pahit?” Bukan yang membacakan 40 menu sambil menatapmu.",
      sections: [
        {
          heading: "Bantu orang mengenali dirinya",
          body: "Beri tiap paket satu kalimat: untuk siapa. “Untuk kamu yang jualan sendiri.” “Untuk tim sampai 10 orang.” Orang memilih berdasarkan siapa dirinya, bukan jumlah fitur. Setelah itu baru tampilkan perbedaannya, dan cukup perbedaannya.",
        },
        {
          heading: "Lebih sedikit pilihan, lebih yakin",
          body: "Dua sampai empat paket biasanya cukup. Boleh menandai satu sebagai saran, asal alasannya jujur, misalnya “cukup untuk kebanyakan toko kecil”. Jangan menulis “Paling Populer” kalau kamu tidak punya datanya.",
        },
        {
          heading: "Hilangkan kejutan",
          body: "Tulis harga total, kapan ditagih, dan cara berhenti, di dekat tombolnya. Kejutan di langkah terakhir adalah alasan klasik orang membatalkan.",
        },
        {
          heading: "Uji A/B: dua versi, satu perbedaan",
          body: "Tampilkan versi A ke separuh orang dan versi B ke separuh lainnya, lalu bandingkan.",
          list: [
            "Tulis dugaanmu dulu: “Kalau ongkir tampil lebih awal, lebih banyak yang membayar.”",
            "Ubah satu hal bermakna saja.",
            "Tentukan jumlah orang dan lama uji sebelum mulai.",
            "Jangan berhenti hanya karena hari ini B sedang unggul.",
          ],
        },
      ],
      steps: {
        title: "Menyederhanakan 6 paket jadi 3",
        items: [
          "Cek siapa memakai paket apa. Dua paket ternyata nyaris tidak ada pembelinya.",
          "Tulis tiga kelompok pengguna: sendiri, tim kecil, perusahaan.",
          "Beri satu kalimat “untuk siapa” dan tiga perbedaan utama di tiap paket.",
          "Uji halaman lama dan baru dengan ukuran: berapa orang yang selesai memilih paket.",
        ],
      },
      takeaways: [
        "Tulis “untuk siapa”, bukan cuma daftar fitur.",
        "Harga, tagihan, dan cara berhenti harus jelas di awal.",
        "Satu uji untuk satu dugaan.",
      ],
      goodExample: "Halaman harga dengan 3 paket. Tiap paket menyebut untuk siapa, satu ditandai sebagai saran, dan perbedaannya cuma beberapa baris.",
      badExample: "Halaman harga dengan 6 paket tanpa saran, penuh istilah teknis. Orang membandingkan lama, lalu menutupnya.",
      commonMistakes: [
        "Pricing penuh jargon fitur tanpa menjelaskan nilai.",
        "Menguji terlalu banyak perubahan sekaligus.",
        "Menyimpulkan A/B test dari data terlalu sedikit.",
        "Mengerjakan ide tanpa menimbang impact/effort.",
      ],
      designerMahal: "Designer mahal merancang keputusan, bukan sekadar tampilan. Mereka tahu cara menguji asumsi sebelum membangun besar-besaran.",
      miniDemo: {
        type: "none",
        title: "Susun before-after",
        description: "Bandingkan conversion flow sebelum dan sesudah perbaikan.",
      },
      practice: [
        "Redesign halaman pricing agar pilihan lebih jelas.",
        "Rancang 1 eksperimen A/B untuk sebuah hipotesis.",
        "Susun before-after conversion flow dengan metrik sukses.",
      ],
      checklist: [
        "Pricing menjelaskan nilai, bukan hanya fitur.",
        "Conversion flow mengurangi friksi dan keraguan.",
        "A/B test menguji satu perubahan bermakna.",
        "Ide diprioritaskan dengan impact/effort.",
      ],
      quiz: [
        {
          q: "Kamu mengganti judul, warna tombol, dan harga sekaligus di versi B. Versi B menang. Apa masalahnya?",
          options: [
            "Hasilnya pasti salah",
            "Kamu tidak tahu perubahan mana yang bekerja",
            "Versi A harus dihapus",
            "Tidak ada masalah",
          ],
          answer: 1,
          explain: "Kemenangannya mungkin nyata, tapi pelajarannya hilang.",
        },
        {
          q: "Label “Paling Populer” boleh dipasang kalau…",
          options: [
            "Kamu ingin paket itu paling laku",
            "Kompetitor melakukannya",
            "Paketnya paling mahal",
            "Datanya memang menunjukkan paket itu paling banyak dipilih",
          ],
          answer: 3,
          explain: "Itu pernyataan fakta. Kalau tidak benar, itu menipu.",
        },
        {
          q: "Baru sehari uji berjalan, B unggul 3 pembelian. Sebaiknya?",
          options: [
            "Langsung pakai B",
            "Lanjutkan sampai jumlah dan waktu yang sudah ditentukan",
            "Langsung pakai A",
            "Ubah B supaya lebih unggul",
          ],
          answer: 1,
          explain: "Selisih kecil di awal sering cuma kebetulan.",
        },
      ],
    },
    {
      id: "m9l3",
      title: "Dark Pattern: Garis Tipis antara Membujuk dan Menipu",
      objective: "Mengenali pola desain yang menipu dan menawarkan pengganti yang tetap baik untuk bisnis.",
      estimatedMinutes: 22,
      hook: "“Tidak, terima kasih. Saya tidak suka hemat.” Kamu pernah menekan tombol seperti itu, kan? Seseorang merancang kalimat itu dengan sengaja.",
      analogy: "Penjual yang bilang “barang ini bagus untuk kulit kering” sedang membujuk. Penjual yang diam-diam memasukkan barang ke keranjangmu sedang menipu. Dua-duanya menaikkan penjualan hari ini. Cuma satu yang membuatmu kembali.",
      sections: [
        {
          heading: "Pola yang sering ditemui",
          body: "Begitu tahu namanya, kamu akan melihatnya di mana-mana.",
          list: [
            "Mempermalukan: tombol tolak yang membuat orang merasa bodoh.",
            "Biaya tersembunyi: biaya tambahan muncul di langkah terakhir.",
            "Pintu satu arah: daftar satu klik, berhenti harus menelepon.",
            "Centang bawaan: langganan sudah dicentang sebelum kamu datang.",
            "Mendesak palsu: hitung mundur yang mulai lagi kalau halaman dimuat ulang.",
          ],
        },
        {
          heading: "Tes tiga pertanyaan",
          body: "Ragu apakah desainmu masih wajar? Tanyakan: apakah orang akan memilih hal yang sama kalau dia paham sepenuhnya? Apakah menolak sama mudahnya dengan menerima? Apakah kamu nyaman menjelaskannya langsung kepada penggunanya?",
        },
        {
          heading: "Kenapa merugikan bisnis juga",
          body: "Angka hari ini memang naik. Lalu datang permintaan pengembalian dana, ulasan bintang satu, dan orang yang tidak pernah kembali. Di sejumlah negara, sebagian pola ini juga bisa melanggar aturan perlindungan konsumen.",
        },
        {
          heading: "Cara bilang tidak dengan sopan",
          body: "Kamu mungkin diminta membuatnya. Jangan cuma menolak, tawarkan pengganti. “Kalau tombol berhentinya kita sembunyikan, keluhan ke CS bisa naik. Bagaimana kalau kita tawarkan jeda satu bulan di halaman berhenti?”",
        },
      ],
      steps: {
        title: "Memperbaiki halaman berhenti langganan",
        items: [
          "Hitung langkahnya. Sekarang ada 5 layar dan satu survei wajib.",
          "Jadikan 2 layar: konfirmasi dan selesai. Survei jadi pilihan.",
          "Tawarkan alternatif yang jujur sekali saja: “Mau jeda dulu sebulan?”",
          "Samakan bobot tombolnya, dan tulis jelas sampai kapan aksesnya masih berlaku.",
        ],
      },
      takeaways: [
        "Menolak harus semudah menerima.",
        "Tanyakan: apakah orang tetap memilih ini kalau paham sepenuhnya?",
        "Saat menolak permintaan yang menipu, bawa penggantinya.",
      ],
      goodExample: "Dua tombol dengan bobot setara: “Ambil diskon” dan “Tidak, terima kasih”. Orang memilih dengan tenang.",
      badExample: "Tombol tolak ditulis kecil dan pucat: “Tidak, saya lebih suka bayar mahal”. Orang merasa dipermalukan.",
      commonMistakes: [
        "Menganggap semua cara menaikkan angka itu sah.",
        "Mencentang pilihan atas nama pengguna.",
        "Menyembunyikan tombol berhenti atau hapus akun.",
        "Membuat hitung mundur yang tidak sungguhan.",
      ],
      designerMahal: "Designer mahal menjaga kepercayaan seperti menjaga uang perusahaan. Sekali habis, tidak ada kampanye yang bisa membelinya kembali.",
      miniDemo: {
        type: "none",
        title: "",
        description: "",
      },
      practice: [
        "Kumpulkan 5 contoh dark pattern dari aplikasi di ponselmu.",
        "Tulis ulang satu tombol yang mempermalukan jadi netral.",
        "Rancang halaman berhenti langganan dengan 2 langkah.",
      ],
      checklist: [
        "Menolak dan menerima sama mudahnya.",
        "Tidak ada pilihan yang sudah dicentang diam-diam.",
        "Semua biaya terlihat sebelum langkah terakhir.",
        "Batas waktu yang ditampilkan memang nyata.",
      ],
      quiz: [
        {
          q: "Mana yang termasuk membujuk secara wajar?",
          options: [
            "“Paket tahunan hemat 2 bulan”, dengan hitungan yang terlihat",
            "Asuransi yang sudah dicentang otomatis",
            "“Sisa 1!” padahal stoknya banyak",
            "Tombol berhenti dengan warna nyaris sama dengan latar",
          ],
          answer: 0,
          explain: "Informasinya benar dan orang bebas memilih.",
        },
        {
          q: "Atasan minta tombol “Hapus akun” disembunyikan. Tanggapan terbaik?",
          options: [
            "Kerjakan tanpa bertanya",
            "Marah lalu menolak",
            "Jelaskan risikonya, lalu tawarkan opsi menonaktifkan sementara",
            "Sembunyikan setengahnya",
          ],
          answer: 2,
          explain: "Penolakan yang membawa pengganti lebih mungkin didengar.",
        },
        {
          q: "Hitung mundur diskon kembali ke 15 menit setiap halaman dimuat ulang. Ini…",
          options: [
            "Strategi harga yang wajar",
            "Rasa mendesak palsu",
            "Uji A/B",
            "Masalah jam di ponsel",
          ],
          answer: 1,
          explain: "Batas waktunya tidak nyata, jadi orang ditekan dengan informasi bohong.",
        },
      ],
    },
  ],
  checklist: [
    "Bisa membaca funnel dan menemukan kebocoran.",
    "Memahami activation, retention, churn.",
    "Bisa merancang pricing dan conversion flow.",
    "Bisa memprioritaskan ide dengan data.",
  ],
  project: {
    title: "Product Teardown & Redesign",
    brief: "Bedah satu produk SaaS dari sisi bisnis, temukan titik bocor, dan usulkan redesign onboarding dengan metrik sukses.",
    deliverables: [
      "Analisis funnel + titik bocor.",
      "Rekomendasi redesign onboarding.",
      "Metrik sukses yang diusulkan.",
      "Before-after conversion flow.",
    ],
  },
};
