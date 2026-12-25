import type { Module } from "@/lib/types";

export const m3: Module = {
  id: "m3",
  slug: "ux-fundamental",
  title: "UX Fundamental",
  month: 3,
  level: "Intermediate",
  tagline: "Dari layar yang cantik ke alur yang masuk akal.",
  description: "Modul ini menggeser fokus dari cantik ke masuk akal. Kamu memetakan alur, mencari ide tanpa menunggu ilham, menata menu, dan menulis kata-kata untuk setiap keadaan layar.",
  goal: "Kamu bisa merancang alur yang masuk akal sebelum menggambar layarnya.",
  learningGoals: [
    "Memisahkan user goal dan business goal lalu mencari titik temunya.",
    "Membuat user flow dan task flow yang jelas.",
    "Menyusun information architecture yang mudah dinavigasi.",
    "Mendesain semua state: loading, empty, error, success.",
    "Mencari banyak ide lalu memilih yang paling menjawab masalah.",
  ],
  illustrationType: "userflow",
  estimatedHours: 20,
  skills: ["uxThinking"],
  lessons: [
    {
      id: "m3l1",
      title: "User Flow: Merancang Perjalanan, Bukan Layar",
      objective: "Memetakan langkah user mencapai tujuan sebelum menyentuh visual.",
      estimatedMinutes: 28,
      hook: "Kamu sudah bikin 12 layar checkout yang cantik. Lalu developer bertanya, “Kalau kartunya ditolak, ke mana?” Kamu diam. Layar ke-13 itu belum ada.",
      analogy: "User flow itu seperti memberi petunjuk jalan ke rumahmu. Petunjuk yang baik bukan cuma “lurus lalu belok kiri”, tapi juga “kalau sudah lewat masjid, berarti kebablasan, putar balik”.",
      sections: [
        {
          heading: "Mulai dari dua tujuan",
          body: "Setiap alur punya dua pihak. User ingin sesuatu, misalnya tiket sebelum kehabisan. Bisnis juga ingin sesuatu, misalnya pembayaran selesai. Tulis dua-duanya di atas halaman. Desain yang baik membuat keduanya tercapai lewat jalan yang sama.",
        },
        {
          heading: "Task flow dulu, user flow kemudian",
          body: "Task flow adalah satu jalan lurus dari awal sampai berhasil. Bikin ini dulu, cukup 5 sampai 7 kotak. Setelah itu tanya di setiap kotak: apa yang bisa gagal di sini? Tambahkan cabangnya, dan jadilah user flow.",
        },
        {
          heading: "Lima bentuk sudah cukup",
          body: "Tidak perlu notasi rumit. Yang penting orang lain bisa membacanya.",
          list: [
            "Mulai: dari mana orang datang.",
            "Aksi: apa yang dia lakukan.",
            "Keputusan: pertanyaan dengan jawaban ya atau tidak.",
            "Berhasil: tujuannya tercapai.",
            "Gagal: apa yang terjadi, dan jalan kembalinya.",
          ],
        },
        {
          heading: "Setiap jalan buntu butuh pintu",
          body: "Kartu ditolak, stok habis, sinyal hilang. Di setiap titik gagal, orang harus tahu tiga hal: apa yang terjadi, apakah datanya aman, dan apa langkah berikutnya. Kalau salah satu tidak terjawab, orang menutup aplikasinya.",
        },
      ],
      steps: {
        title: "Membuat alur pesan tiket travel",
        items: [
          "Tulis dua tujuan. User: dapat kursi untuk Jumat sore. Bisnis: pembayaran masuk.",
          "Gambar jalan lurusnya: cari jadwal, pilih kursi, isi data, bayar, dapat tiket.",
          "Tandai titik rawan: kursi keburu diambil, pembayaran gagal, waktu habis.",
          "Beri jalan kembali. Kursi diambil orang? Tawarkan kursi lain di jam yang sama, data yang sudah diisi tetap tersimpan.",
        ],
      },
      takeaways: [
        "Gambar alurnya sebelum menggambar layarnya.",
        "Di setiap kotak, tanyakan: apa yang bisa gagal di sini?",
        "Setiap kegagalan harus punya jalan kembali.",
      ],
      goodExample: "Alur checkout yang punya cabang saat pembayaran gagal, lengkap dengan jalan kembali untuk mencoba cara lain.",
      badExample: "Flow yang hanya menggambar 'happy path'. Saat pembayaran gagal, user terjebak tanpa petunjuk apa yang harus dilakukan.",
      commonMistakes: [
        "Langsung mendesain UI tanpa memetakan flow.",
        "Hanya merancang happy path, melupakan error.",
        "Label navigasi memakai istilah internal tim.",
        "Terlalu banyak langkah untuk satu tugas sederhana.",
      ],
      designerMahal: "Designer mahal merancang juga saat-saat buruk: error, koneksi putus, data kosong. Pengalaman premium terasa saat hal jelek ditangani dengan tenang.",
      miniDemo: {
        type: "userflow",
        title: "Coba User Flow Builder",
        description: "Susun node Start, Action, Decision, Success, Error secara visual.",
      },
      practice: [
        "Buat user flow aplikasi booking tiket lengkap dengan error.",
        "Buat task flow login yang ideal.",
        "Gambar information architecture tree untuk aplikasi catatan.",
      ],
      checklist: [
        "Flow punya jalur sukses dan jalur error.",
        "Setiap decision punya cabang yang jelas.",
        "Label navigasi memakai bahasa user.",
        "Jumlah langkah seminimal mungkin.",
      ],
      quiz: [
        {
          q: "Kamu baru mulai merancang alur login. Apa yang dibuat lebih dulu?",
          options: [
            "Satu jalan lurus dari buka aplikasi sampai masuk",
            "Semua kemungkinan gagal sekaligus",
            "Tampilan akhir layar login",
            "Animasi pindah layar",
          ],
          answer: 0,
          explain: "Jalan lurus memberi kerangka. Cabang gagal lebih mudah ditambahkan setelah kerangkanya jelas.",
        },
        {
          q: "Pembayaran gagal. Pesan mana yang paling membantu?",
          options: [
            "“Error 402: transaction declined.”",
            "“Ups! Terjadi kesalahan.”",
            "“Pembayaran belum berhasil dan saldomu tidak terpotong. Coba kartu lain atau transfer bank.”",
            "“Kartu Anda bermasalah.”",
          ],
          answer: 2,
          explain: "Orang perlu tahu apa yang terjadi, apakah uangnya aman, dan bisa apa sekarang. Pesan itu menjawab ketiganya.",
        },
        {
          q: "Apa tanda sebuah user flow belum selesai?",
          options: [
            "Bentuk kotaknya tidak seragam",
            "Ada cabang gagal yang berhenti begitu saja",
            "Jumlah layarnya sedikit",
            "Belum ada warnanya",
          ],
          answer: 1,
          explain: "Cabang yang berhenti berarti ada orang yang akan terjebak di sana.",
        },
      ],
    },
    {
      id: "m3l2",
      title: "Wireframe & Kata-kata untuk Semua Keadaan Layar",
      objective: "Membuat wireframe low-fidelity dan menulis microcopy yang membantu user di setiap state.",
      estimatedMinutes: 24,
      hook: "Aplikasi catatan baru saja dipasang. Kamu buka, dan yang muncul cuma layar putih dengan tulisan “No data”. Rusak? Belum selesai memuat? Harus ngapain?",
      analogy: "Wireframe itu seperti denah rumah. Kamu tidak memilih warna gorden sebelum tahu letak pintunya. Mengubah denah cukup pakai penghapus, mengubah rumah jadi harus pakai palu.",
      sections: [
        {
          heading: "Gambar kasar dulu, dengan sengaja",
          body: "Wireframe kasar berisi kotak, garis, dan teks asli. Tanpa warna, tanpa foto. Tampilannya yang jelek justru berguna: orang jadi mengomentari urutannya, bukan warna tombolnya. Buat dua atau tiga versi dalam sepuluh menit, lalu pilih.",
        },
        {
          heading: "Setiap layar punya empat keadaan",
          body: "Layar yang penuh data cuma salah satunya. Tiga lainnya sering dilupakan, padahal sering dilihat.",
          list: [
            "Memuat: tunjukkan bentuk isinya yang samar, supaya orang tahu apa yang akan datang.",
            "Kosong: jelaskan kenapa kosong, lalu beri satu tombol untuk mulai.",
            "Gagal: jelaskan apa yang terjadi dan cara mencoba lagi.",
            "Berhasil: pastikan aksinya sudah tercatat.",
          ],
        },
        {
          heading: "Tulisan adalah bagian dari desain",
          body: "Ganti “Submit” jadi “Kirim lamaran”, dan orang tahu apa yang akan terjadi. Tulis tombol dengan kata kerja. Tulis kesalahan tanpa menyalahkan: bukan “Input salah”, tapi “Nomor HP minimal 10 angka”.",
        },
        {
          heading: "Form: tanya seperlunya",
          body: "Setiap kolom adalah pertanyaan, dan setiap pertanyaan adalah alasan untuk pergi. Hapus yang tidak dipakai. Taruh label di atas kolom, tampilkan kesalahan di dekat kolomnya, dan jelaskan formatnya sebelum orang salah mengisi.",
        },
      ],
      steps: {
        title: "Menyelamatkan layar “No data”",
        items: [
          "Jawab dulu: kenapa kosong? Karena orangnya baru mendaftar.",
          "Tulis judul yang bilang apa adanya: “Belum ada catatan”.",
          "Tambah satu kalimat manfaat: “Catatanmu akan muncul di sini dan bisa dibuka tanpa internet.”",
          "Beri satu tombol yang jelas: “Tulis catatan pertama”.",
        ],
      },
      takeaways: [
        "Mulai dari gambar kasar supaya mudah dibuang.",
        "Rancang keadaan memuat, kosong, gagal, dan berhasil untuk tiap layar.",
        "Tombol pakai kata kerja, pesan kesalahan pakai solusi.",
      ],
      goodExample: "Empty state daftar tugas: ilustrasi ramah, teks 'Belum ada tugas. Tambahkan tugas pertamamu untuk mulai.' dan tombol 'Tambah Tugas'.",
      badExample: "Empty state hanya menampilkan tulisan 'No data' tanpa konteks dan tanpa aksi, membuat user bingung harus apa.",
      commonMistakes: [
        "Melompat langsung ke high-fidelity.",
        "Melupakan loading dan empty state.",
        "Pesan error menyalahkan user ('Input Anda salah').",
        "Label form ditaruh di dalam field sebagai placeholder saja.",
      ],
      designerMahal: "Designer mahal tahu kata-kata adalah UI. Satu kalimat empty state yang tepat bisa menyelamatkan user yang hampir menyerah.",
      miniDemo: {
        type: "wireframe",
        title: "Coba Wireframe Builder",
        description: "Susun blok wireframe sederhana lewat drag pada Playground.",
      },
      practice: [
        "Buat wireframe low-fi dashboard SaaS.",
        "Redesign form panjang menjadi multi-step yang ramah.",
        "Tulis microcopy untuk loading, empty, error, dan success.",
      ],
      checklist: [
        "Wireframe menunjukkan hierarki tanpa detail visual berlebihan.",
        "Empat state dirancang untuk layar berdata.",
        "Pesan error menjelaskan solusi, bukan menyalahkan.",
        "Label form jelas dan tidak hanya placeholder.",
      ],
      quiz: [
        {
          q: "Kamu menunjukkan ide awal ke tim dan mereka malah membahas warna tombol. Apa yang sebaiknya diubah?",
          options: [
            "Minta mereka diam soal warna",
            "Siapkan tiga pilihan warna",
            "Langsung buat versi jadinya",
            "Tunjukkan versi yang lebih kasar tanpa warna",
          ],
          answer: 3,
          explain: "Tampilan yang terlalu jadi mengundang komentar soal kulit. Gambar kasar mengarahkan obrolan ke susunan.",
        },
        {
          q: "Mana layar kosong yang paling baik?",
          options: [
            "“No data available”",
            "Ilustrasi lucu tanpa tulisan",
            "“Belum ada pesanan. Pesananmu akan muncul di sini.” dengan tombol “Lihat menu”",
            "Layar putih supaya bersih",
          ],
          answer: 2,
          explain: "Ada penjelasan, ada harapan, ada langkah berikutnya.",
        },
        {
          q: "Mana teks tombol yang paling jelas?",
          options: ["“Kirim lamaran”", "“OK”", "“Submit”", "“Lanjut”"],
          answer: 0,
          explain: "Tombol yang menyebut hasilnya membuat orang yakin sebelum menekan.",
        },
      ],
    },
    {
      id: "m3l3",
      title: "Design Thinking: Mencari Ide Tanpa Menunggu Ilham",
      objective: "Mengubah masalah menjadi banyak ide, lalu memilih satu yang layak dicoba.",
      estimatedMinutes: 26,
      hook: "Kamu duduk di depan layar kosong menunggu ide bagus. Sejam lewat. Yang muncul cuma satu ide, dan karena cuma satu, kamu langsung jatuh cinta padanya.",
      analogy: "Mencari ide itu seperti memotret. Fotografer mengambil 100 foto lalu memilih satu. Tidak ada yang berharap jepretan pertama langsung jadi sampul majalah.",
      sections: [
        {
          heading: "Lima tahap yang boleh bolak-balik",
          body: "Design thinking adalah cara kerja, bukan upacara. Lima tahapnya bisa kamu ulang kapan saja.",
          list: [
            "Empati: pahami orangnya.",
            "Rumuskan: tulis masalahnya dalam satu kalimat.",
            "Cari ide: sebanyak mungkin.",
            "Buat contoh: cukup untuk dicoba.",
            "Uji: lihat apa yang terjadi, lalu mundur kalau perlu.",
          ],
        },
        {
          heading: "Ubah masalah jadi pertanyaan",
          body: "Pakai awalan “Bagaimana kalau kita bisa…”. Terlalu lebar: “Bagaimana kalau kita bisa membuat orang sehat?” Terlalu sempit: “Bagaimana kalau tombolnya hijau?” Yang pas: “Bagaimana kalau kita bisa membantu perantau masak sendiri di hari kerja?”",
        },
        {
          heading: "SCAMPER, pancingan saat buntu",
          body: "Ambil ide yang sudah ada, lalu tanya satu per satu.",
          list: [
            "Substitute: apa yang bisa diganti?",
            "Combine: apa yang bisa digabung?",
            "Adapt: apa yang bisa dicontek dari bidang lain?",
            "Modify: apa yang bisa diperbesar atau diperkecil?",
            "Put to other use: bisa dipakai untuk apa lagi?",
            "Eliminate: apa yang bisa dibuang?",
            "Reverse: bagaimana kalau urutannya dibalik?",
          ],
        },
        {
          heading: "Pisahkan mencari dan memilih",
          body: "Otak susah mengerem dan mengegas bersamaan. Jadi beri waktu khusus untuk mencari, misalnya 10 menit tanpa komentar. Baru setelah itu memilih. Beri tiap orang tiga titik suara, tempel di ide yang paling menjawab pertanyaan, bukan yang paling keren.",
        },
      ],
      steps: {
        title: "Mencari ide untuk aplikasi masak anak kos",
        items: [
          "Rumuskan: “Bagaimana kalau kita bisa membantu anak kos masak dengan satu panci?”",
          "Lipat kertas jadi delapan kotak. Satu menit per kotak, satu ide per kotak. Jelek tidak apa-apa.",
          "Pakai SCAMPER di ide ketiga. Eliminate: bagaimana kalau tanpa daftar belanja, cukup bahan yang sudah ada?",
          "Pilih dua dengan titik suara, lalu gambar kasar keduanya untuk dites besok.",
        ],
      },
      takeaways: [
        "Kejar jumlah dulu, mutu belakangan.",
        "Pertanyaan yang pas ukurannya melahirkan ide yang pas.",
        "Jangan menilai ide saat sedang mencarinya.",
      ],
      goodExample: "Papan berisi belasan ide kasar dengan titik suara. Dua ide terpilih, dan semua orang tahu alasannya.",
      badExample: "Satu ide digambar rapi sampai detail sejak hari pertama. Saat ternyata keliru, tidak ada cadangan dan semua sudah terlanjur sayang.",
      commonMistakes: [
        "Berhenti di ide pertama karena terasa sudah bagus.",
        "Mengomentari ide orang saat waktu mencari belum habis.",
        "Merumuskan masalah yang di dalamnya sudah ada jawabannya.",
        "Memilih ide yang paling keren, bukan yang menjawab masalah.",
      ],
      designerMahal: "Designer mahal tidak lebih sering dapat ilham. Mereka membuat lebih banyak ide jelek dalam waktu lebih singkat, lalu berani membuangnya.",
      miniDemo: {
        type: "none",
        title: "",
        description: "",
      },
      practice: [
        "Tulis 5 pertanyaan “Bagaimana kalau kita bisa…” untuk satu masalah di sekitarmu.",
        "Isi 8 kotak ide dalam 8 menit untuk satu pertanyaan.",
        "Pakai tujuh pertanyaan SCAMPER pada aplikasi yang sering kamu pakai.",
      ],
      checklist: [
        "Masalahnya tertulis dalam satu kalimat.",
        "Saya punya minimal 8 ide sebelum memilih.",
        "Waktu mencari dan memilih saya pisahkan.",
        "Ide terpilih menjawab pertanyaan awal.",
      ],
      quiz: [
        {
          q: "Pertanyaan mana yang ukurannya paling pas?",
          options: [
            "Bagaimana kalau kita bisa memperbaiki rumah sakit?",
            "Bagaimana kalau tombol antreannya lebih besar?",
            "Bagaimana kalau kita bisa membantu pasien tahu kapan gilirannya tanpa duduk di ruang tunggu?",
            "Bagaimana kalau kita membuat aplikasi antrean dengan notifikasi?",
          ],
          answer: 2,
          explain: "Yang pertama jelas orang dan masalahnya, tapi jawabannya masih terbuka. Yang terakhir sudah memuat solusinya.",
        },
        {
          q: "Di tengah waktu mencari ide, seseorang bilang “itu mahal”. Apa yang sebaiknya dilakukan?",
          options: [
            "Catat keberatannya, bahas nanti saat memilih",
            "Langsung hapus idenya",
            "Hitung biayanya sekarang",
            "Hentikan sesinya",
          ],
          answer: 0,
          explain: "Menilai terlalu cepat membuat orang takut melempar ide. Keberatannya tetap berguna, tapi nanti.",
        },
        {
          q: "Aplikasi parkir: “Bagaimana kalau orang bayar saat keluar, bukan saat masuk?” Ini huruf SCAMPER yang mana?",
          options: ["Combine", "Substitute", "Modify", "Reverse"],
          answer: 3,
          explain: "Urutannya dibalik, dan itu Reverse.",
        },
      ],
    },
    {
      id: "m3l4",
      title: "Information Architecture: Menaruh Barang di Rak yang Benar",
      objective: "Menyusun dan menamai menu supaya orang menemukan yang dicari tanpa bertanya.",
      estimatedMinutes: 24,
      hook: "Kamu mencari cara membatalkan langganan. Bukan di Profil. Bukan di Pembayaran. Ternyata di “Preferensi > Kelola Layanan > Lainnya”. Fiturnya ada, tapi buatmu sama saja dengan tidak ada.",
      analogy: "Information architecture itu menata minimarket. Orang mencari gula di dekat kopi dan teh, bukan di rak “Produk Kristal Olahan Tebu”, walaupun secara teknis itu benar.",
      sections: [
        {
          heading: "Kelompokkan menurut kepala orang",
          body: "Tim cenderung menyusun menu mengikuti struktur kantornya: Divisi A, Divisi B. Padahal pengguna tidak kenal divisimu. Susun menurut hal yang ingin mereka lakukan, misalnya Belanja, Pesanan, Bantuan.",
        },
        {
          heading: "Nama yang bisa ditebak",
          body: "Uji setiap nama menu dengan satu pertanyaan: kalau orang cuma melihat kata ini, apa yang dia kira ada di dalamnya? Kata yang lucu atau istilah internal hampir selalu kalah dari kata yang biasa.",
        },
        {
          heading: "Lebar atau dalam?",
          body: "Menu yang lebar punya banyak pilihan di satu tempat. Menu yang dalam punya sedikit pilihan, tapi harus diklik berkali-kali. Yang penting bukan jumlah kliknya, tapi keyakinan di setiap klik. Tiga klik yang yakin lebih enak daripada satu klik yang ragu.",
        },
        {
          heading: "Card sorting: biarkan orang yang menyusun",
          body: "Tulis setiap fitur di selembar kartu, lalu minta 5 sampai 10 orang mengelompokkannya dan memberi nama tiap kelompok. Kelompok yang terus muncul adalah menumu. Kartu yang selalu bikin bingung adalah fitur yang namanya perlu diganti.",
        },
      ],
      steps: {
        title: "Menata ulang menu aplikasi klinik",
        items: [
          "Daftar semua isinya: jadwal dokter, hasil lab, tagihan, resep, alamat, profil keluarga.",
          "Minta 5 pasien mengelompokkan kartunya. Catat nama yang mereka pakai.",
          "Pilih nama yang paling sering muncul: “Janji Temu”, bukan “Manajemen Kunjungan”.",
          "Uji balik: “Kamu mau lihat hasil lab, buka menu mana?” Kalau sebagian besar langsung benar, susunannya jalan.",
        ],
      },
      takeaways: [
        "Susun menu menurut tujuan pengguna, bukan struktur kantor.",
        "Pakai kata biasa yang isinya bisa ditebak.",
        "Tanya orang: “Kalau mau ini, kamu buka mana?”",
      ],
      goodExample: "Menu berisi Janji Temu, Hasil Lab, dan Tagihan. Pasien langsung tahu harus membuka yang mana.",
      badExample: "Menu berisi Layanan Terpadu, Modul Rekam, dan Portal Finansial. Benar menurut kantor, membingungkan menurut pasien.",
      commonMistakes: [
        "Menyalin struktur organisasi jadi struktur menu.",
        "Menaruh semua yang sulit dikelompokkan di “Lainnya”.",
        "Memakai nama kreatif yang tidak bisa ditebak isinya.",
        "Tidak pernah menguji susunannya ke orang luar.",
      ],
      designerMahal: "Designer mahal tidak bangga dengan menu yang lengkap. Mereka bangga kalau tidak ada yang perlu bertanya letaknya di mana.",
      miniDemo: {
        type: "wireframe",
        title: "Coba susun rangka halaman",
        description: "Pindahkan blok-bloknya dan rasakan bagaimana urutan mengubah cerita halaman.",
      },
      practice: [
        "Pilih satu aplikasi, gambar pohon menunya sampai dua tingkat.",
        "Lakukan card sorting dengan 3 teman memakai 12 kartu.",
        "Ganti 5 nama menu yang membingungkan di aplikasi yang kamu pakai.",
      ],
      checklist: [
        "Setiap nama menu bisa ditebak isinya.",
        "Tidak ada menu “Lainnya” yang jadi gudang.",
        "Susunan sudah diuji ke minimal 3 orang.",
        "Posisi pengguna selalu terlihat (menu aktif ditandai).",
      ],
      quiz: [
        {
          q: "Di card sorting, “Voucher” dimasukkan ke kelompok yang berbeda-beda oleh hampir semua orang. Apa artinya?",
          options: [
            "Pesertanya kurang pintar",
            "Nama atau tempatnya membingungkan dan perlu dipikirkan ulang",
            "Voucher harus dihapus",
            "Jumlah kartunya kurang",
          ],
          answer: 1,
          explain: "Kalau orang tidak sepakat, menunya juga akan ditebak salah. Coba ganti nama, atau tampilkan di dua tempat yang masuk akal.",
        },
        {
          q: "Mana nama menu yang paling mudah ditebak?",
          options: ["Aktivitas+", "Hub", "Transaksional", "Pesanan Saya"],
          answer: 3,
          explain: "Orang tahu isinya sebelum membuka. Itu tugas utama sebuah nama.",
        },
        {
          q: "Rekanmu ingin semua fitur maksimal satu klik dari beranda, jadi menunya 24 buah. Keberatanmu?",
          options: [
            "Beranda jadi lambat dibuka",
            "Memilih di antara 24 menu lebih berat daripada beberapa klik yang yakin",
            "24 bukan kelipatan 8",
            "Tidak ada keberatan, makin sedikit klik makin baik",
          ],
          answer: 1,
          explain: "Jumlah klik bukan ukuran utama. Yang melelahkan adalah ragu di setiap pilihan.",
        },
      ],
    },
  ],
  checklist: [
    "Bisa memetakan user flow dan task flow.",
    "Memahami information architecture dasar.",
    "Selalu merancang loading, empty, error, success.",
    "Menulis microcopy yang membantu user.",
  ],
  project: {
    title: "UX Blueprint Aplikasi Booking",
    brief: "Buat blueprint UX lengkap untuk aplikasi booking: user flow, IA, wireframe low-fi, dan microcopy untuk semua state.",
    deliverables: [
      "User flow dengan jalur sukses dan error.",
      "Information architecture tree.",
      "Wireframe low-fi 5-8 layar.",
      "Kumpulan microcopy untuk setiap state.",
    ],
  },
};
