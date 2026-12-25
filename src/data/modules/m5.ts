import type { Module } from "@/lib/types";

export const m5: Module = {
  id: "m5",
  slug: "mobile-app-design",
  title: "Mobile App Design",
  month: 5,
  level: "Intermediate",
  tagline: "Nyaman dipakai satu tangan, sambil berdiri di bus.",
  description: "Layar kecil punya aturannya sendiri. Kamu belajar menata tombol sesuai jangkauan jempol, membuat form yang ringan, dan memilih antara lembar bawah, dialog, atau halaman baru.",
  goal: "Kamu bisa merancang aplikasi mobile yang nyaman dipakai satu tangan.",
  learningGoals: [
    "Menempatkan aksi penting dalam jangkauan ibu jari.",
    "Menyusun navigasi mobile yang jelas.",
    "Mendesain onboarding dan form mobile yang ringan.",
    "Memahami perbedaan pola iOS dan Android.",
    "Memilih wadah yang tepat: lembar bawah, dialog, atau halaman baru.",
  ],
  illustrationType: "mobile",
  estimatedHours: 18,
  skills: ["visualUI", "uxThinking"],
  lessons: [
    {
      id: "m5l1",
      title: "Zona Jempol & Navigasi: Desain untuk Satu Tangan",
      objective: "Menata layout mobile berdasarkan cara tangan manusia memegang ponsel.",
      estimatedMinutes: 24,
      hook: "Kamu berdiri di bus. Satu tangan pegangan, satu tangan pegang ponsel. Tombol yang kamu butuhkan ada di pojok kiri atas. Sekarang pilih: ponselnya jatuh, atau kamu yang jatuh.",
      analogy: "Bayangkan kokpit mobil. Setir dan sein ada di dekat tangan karena sering dipakai. Tombol setelan jam boleh jauh. Layar ponsel juga punya bagian yang dekat dan yang jauh.",
      sections: [
        {
          heading: "Bagian bawah itu emas",
          body: "Banyak orang memakai ponsel dengan satu tangan, dan jempol paling nyaman bergerak di bagian bawah sampai tengah layar. Taruh aksi yang sering dipakai di sana. Bagian atas cocok untuk judul dan informasi yang cukup dilihat.",
        },
        {
          heading: "Menu bawah: 3 sampai 5, dengan tulisan",
          body: "Menu bawah selalu terlihat dan mudah dijangkau. Batasi 3 sampai 5 isi, dan selalu sertakan tulisan. Ikon hati bisa berarti suka, simpan, atau kesehatan. Satu kata kecil di bawahnya menghapus keraguan itu.",
        },
        {
          heading: "Target sentuh yang ramah jari",
          body: "Ujung jari tidak setajam kursor.",
          list: [
            "Pedoman Apple: minimal 44 x 44 pt.",
            "Pedoman Android: minimal 48 x 48 dp.",
            "WCAG 2.2 level AA: minimal 24 x 24 px, dengan beberapa pengecualian.",
            "Ikonnya boleh kecil, asalkan area sentuhnya besar.",
          ],
        },
        {
          heading: "Hormati kebiasaan tiap sistem",
          body: "Pengguna iPhone terbiasa mengusap dari tepi kiri untuk kembali. Pengguna Android punya tombol atau gestur kembali sendiri. Jangan melawan kebiasaan itu. Kalau memakai gestur tersembunyi, sediakan juga tombol yang terlihat.",
        },
      ],
      steps: {
        title: "Memindahkan tombol ke tempat yang benar",
        items: [
          "Tangkap layar utama aplikasimu, lalu gambar busur jempol dari pojok kanan bawah.",
          "Tandai tiga aksi yang paling sering dipakai.",
          "Pindahkan yang berada di luar busur. “Tambah transaksi” turun dari pojok atas ke tengah bawah.",
          "Pegang ponselmu dengan satu tangan dan coba. Tubuhmu penguji yang paling jujur.",
        ],
      },
      takeaways: [
        "Aksi yang sering dipakai ditaruh di bawah.",
        "Menu bawah 3 sampai 5 isi, selalu dengan tulisan.",
        "Buat area sentuh minimal 44 sampai 48.",
      ],
      goodExample: "Aksi utama ada di bawah, menu bawah berlabel, dan semuanya terjangkau jempol.",
      badExample: "Aksi penting ada di pojok kiri atas dan ikonnya tanpa tulisan. Orang harus meraih sambil menebak.",
      commonMistakes: [
        "Menaruh aksi utama di area sulit dijangkau.",
        "Touch target terlalu kecil dan berdekatan.",
        "Mengandalkan ikon tanpa label.",
        "Mengabaikan konvensi platform.",
      ],
      designerMahal: "Designer mahal mendesain untuk tubuh manusia, bukan hanya layar. Mereka tahu kenyamanan ibu jari adalah bagian dari pengalaman.",
      miniDemo: {
        type: "none",
        title: "Peta thumb zone",
        description: "Tandai area jangkauan ibu jari pada wireframe mobilemu.",
      },
      practice: [
        "Buat mobile app 15 screen dengan bottom nav konsisten.",
        "Rancang heatmap thumb zone untuk satu layar utama.",
        "Audit 1 aplikasi: mana aksi yang sulit dijangkau.",
      ],
      checklist: [
        "Aksi utama berada di jangkauan ibu jari.",
        "Navigasi utama 3-5 item dengan label.",
        "Touch target nyaman dan tidak berdempetan.",
        "Pola sesuai konvensi platform.",
      ],
      quiz: [
        {
          q: "Aplikasi catatan belanja. Aksi paling sering: menambah barang. Taruh di mana?",
          options: [
            "Ikon di pojok kiri atas",
            "Tombol di bagian bawah layar",
            "Di dalam menu garis tiga",
            "Muncul kalau layar digoyang",
          ],
          answer: 1,
          explain: "Paling sering dipakai berarti paling dekat dengan jempol.",
        },
        {
          q: "Ikon tutup hanya 16px dan orang sering meleset. Perbaikan paling pas?",
          options: [
            "Beri warna merah",
            "Pindahkan ke pojok kiri",
            "Hapus ikonnya",
            "Perbesar area sentuhnya jadi 44 atau 48 tanpa harus membesarkan ikonnya",
          ],
          answer: 3,
          explain: "Yang meleset adalah area sentuh, bukan gambarnya. Ruang di sekeliling ikon bisa ikut menangkap sentuhan.",
        },
        {
          q: "Menu bawahmu berisi 7 ikon tanpa tulisan. Apa yang dilakukan lebih dulu?",
          options: [
            "Kecilkan ikonnya supaya muat",
            "Pangkas jadi maksimal 5 dan beri tulisan",
            "Buat menunya bisa digeser ke samping",
            "Beri warna berbeda di tiap ikon",
          ],
          answer: 1,
          explain: "Terlalu banyak dan tidak jelas adalah dua masalah berbeda. Pangkas menyelesaikan yang pertama, tulisan yang kedua.",
        },
      ],
    },
    {
      id: "m5l2",
      title: "Perkenalan & Form Mobile yang Tidak Menyiksa",
      objective: "Membuat first impression yang mulus dan form mobile yang tidak menyiksa.",
      estimatedMinutes: 22,
      hook: "Kamu pasang aplikasi buat pesan galon. Lima layar perkenalan, izin lokasi, izin notifikasi, lalu form sepuluh kolom. Galonnya belum dipesan, kamu sudah haus.",
      analogy: "Perkenalan aplikasi itu seperti pelayan restoran. Yang baik memberi menu dan membiarkanmu duduk. Yang buruk menahanmu di pintu untuk menceritakan sejarah restorannya.",
      sections: [
        {
          heading: "Tunjukkan manfaatnya dulu",
          body: "Biarkan orang mencoba sebelum mendaftar kalau bisa. Kalau perlu perkenalan, cukup satu sampai tiga layar, dan selalu bisa dilewati. Ukurannya sederhana: berapa detik sampai orang merasakan gunanya?",
        },
        {
          heading: "Minta izin saat ada alasannya",
          body: "Jangan meminta izin lokasi di detik pertama. Minta saat orang menekan “Cari toko terdekat”. Di saat itu alasannya jelas, dan kemungkinan disetujui jauh lebih besar.",
        },
        {
          heading: "Form yang ringan di jempol",
          body: "Mengetik di ponsel itu kerja keras. Kurangi kerjanya.",
          list: [
            "Hapus kolom yang tidak dipakai hari ini.",
            "Tampilkan papan angka untuk nomor telepon dan kode.",
            "Manfaatkan isi otomatis untuk nama, alamat, dan kode OTP.",
            "Ganti ketikan dengan pilihan kalau pilihannya sedikit.",
          ],
        },
        {
          heading: "Kesalahan yang memaafkan",
          body: "Tampilkan kesalahan di bawah kolomnya, setelah orang selesai mengisi, bukan di setiap huruf. Yang paling penting: jangan pernah mengosongkan isian yang sudah benar. Sediakan juga tombol untuk melihat kata sandi.",
        },
      ],
      steps: {
        title: "Memangkas form daftar dari 10 jadi 3 kolom",
        items: [
          "Tulis kesepuluh kolom. Di sampingnya, tulis dipakai untuk apa dan kapan.",
          "Coret yang tidak dipakai hari ini: tanggal lahir, jenis kelamin, kode referral, ulangi kata sandi.",
          "Tunda yang dipakai nanti: alamat ditanyakan saat pesanan pertama.",
          "Sisanya nama, nomor HP, dan kata sandi dengan tombol lihat. Tiga kolom, satu layar.",
        ],
      },
      takeaways: [
        "Biarkan orang merasakan gunanya secepat mungkin.",
        "Minta izin dan data saat dibutuhkan, bukan di awal.",
        "Jangan pernah menghapus isian yang sudah benar.",
      ],
      goodExample: "Form daftar 3 field dengan keyboard sesuai tipe, validasi inline, dan tombol lihat password. Cepat dan tidak membuat frustrasi.",
      badExample: "Form daftar 10 field dalam satu layar, keyboard salah tipe, error baru muncul setelah submit dan mengosongkan semua isian.",
      commonMistakes: [
        "Onboarding terlalu panjang sebelum user melihat nilai.",
        "Meminta izin notifikasi di detik pertama.",
        "Form terlalu banyak field.",
        "Reset form saat terjadi error.",
      ],
      designerMahal: "Designer mahal menghargai energi user. Setiap field yang dihapus dan setiap ketukan yang dipangkas adalah hadiah untuk user.",
      miniDemo: {
        type: "buttonstate",
        title: "Uji state komponen",
        description: "Lihat state input default, focus, error, success di simulator.",
      },
      practice: [
        "Buat onboarding 4 screen yang menunjukkan nilai cepat.",
        "Desain form mobile yang mudah dengan validasi inline.",
        "Buat empty state dan error state untuk satu fitur.",
      ],
      checklist: [
        "Onboarding singkat dan menunjukkan nilai.",
        "Form minimal field dengan keyboard tepat.",
        "Error inline dan tidak mengosongkan form.",
        "Empty & error state dirancang ramah.",
      ],
      quiz: [
        {
          q: "Kapan waktu terbaik meminta izin kamera?",
          options: [
            "Saat orang menekan “Pindai struk”",
            "Saat aplikasi pertama kali dibuka",
            "Di layar perkenalan kedua",
            "Saat mendaftar akun",
          ],
          answer: 0,
          explain: "Orang baru saja meminta sesuatu yang butuh kamera, jadi izinnya masuk akal.",
        },
        {
          q: "Atasan ingin menambah kolom “Tahu kami dari mana?” di form daftar. Saran terbaik?",
          options: [
            "Jadikan wajib supaya datanya lengkap",
            "Taruh di kolom pertama",
            "Tanyakan setelah orang selesai mendaftar, dan boleh dilewati",
            "Ganti dengan kolom tanggal lahir",
          ],
          answer: 2,
          explain: "Datanya berguna untuk bisnis, bukan untuk pengguna. Jangan jadikan penghalang di pintu masuk.",
        },
        {
          q: "Orang salah mengisi nomor HP lalu menekan Daftar. Perilaku terbaik?",
          options: [
            "Semua isian dikosongkan supaya diulang dari awal",
            "Isian lain tetap ada, muncul pesan di bawah nomor HP",
            "Muncul jendela “Form tidak valid”",
            "Tombol Daftar menghilang",
          ],
          answer: 1,
          explain: "Orang hanya perlu memperbaiki satu hal, di tempat yang jelas.",
        },
      ],
    },
    {
      id: "m5l3",
      title: "Bottom Sheet, Dialog, atau Halaman Baru?",
      objective: "Memilih wadah yang tepat untuk isi tambahan di layar mobile.",
      estimatedMinutes: 20,
      hook: "Kamu sedang membaca daftar kos. Kamu tekan “Filter”, dan aplikasi membawamu ke halaman lain. Setelah kembali, posisi gulirmu hilang dan kamu mulai lagi dari atas.",
      analogy: "Bottom sheet itu seperti laci meja. Kamu tarik, ambil yang perlu, lalu dorong lagi. Mejanya tetap di depanmu. Halaman baru itu pindah ruangan, dan dialog itu orang yang menghadangmu sambil bertanya, “Yakin?”",
      sections: [
        {
          heading: "Tiga wadah, tiga tingkat gangguan",
          body: "Semakin besar gangguannya, semakin kuat alasannya harus ada.",
          list: [
            "Bottom sheet: pilihan ringan yang masih berhubungan dengan layar di belakangnya. Contoh: filter, bagikan.",
            "Dialog: keputusan penting yang harus dijawab sekarang. Contoh: hapus akun.",
            "Halaman baru: tugas panjang yang butuh perhatian penuh. Contoh: isi data penumpang.",
          ],
        },
        {
          heading: "Resep bottom sheet yang enak",
          body: "Beri pegangan kecil di atasnya sebagai tanda bisa ditarik. Beri judul supaya orang tahu ini lembar apa. Taruh tombol utama di bawah, dekat jempol. Biarkan sedikit layar di belakangnya terlihat, supaya orang ingat sedang ada di mana.",
        },
        {
          heading: "Selalu ada jalan keluar yang terlihat",
          body: "Menarik ke bawah dan menekan area gelap itu nyaman, tapi tidak semua orang tahu. Sediakan juga tombol tutup. Pengguna pembaca layar dan orang yang sulit mengusap sangat bergantung padanya.",
        },
        {
          heading: "Jangan menumpuk",
          body: "Lembar di atas lembar di atas dialog membuat orang tersesat. Kalau kamu butuh lapis kedua, itu tanda isinya seharusnya jadi halaman sendiri.",
        },
      ],
      steps: {
        title: "Memindahkan filter kos ke bottom sheet",
        items: [
          "Cek tugasnya: memilih harga dan fasilitas, kurang dari semenit, masih berhubungan dengan daftar. Cocok jadi lembar bawah.",
          "Isi seperlunya: rentang harga, 6 fasilitas dalam bentuk chip, dan tombol reset.",
          "Tulis hasilnya di tombol: “Lihat 24 kos”. Angkanya berubah setiap filter diganti.",
          "Setelah ditutup, daftar tetap di posisi semula dan filter aktif terlihat di atasnya.",
        ],
      },
      takeaways: [
        "Lembar bawah untuk pilihan ringan, dialog untuk keputusan penting, halaman untuk tugas panjang.",
        "Selalu sediakan tombol tutup yang terlihat.",
        "Kalau butuh lapis kedua, jadikan halaman.",
      ],
      goodExample: "Filter muncul sebagai lembar bawah. Daftarnya masih terlihat di belakang, dan tombolnya dekat jempol.",
      badExample: "Filter muncul sebagai dialog kecil di tengah layar. Isinya sempit, tombolnya jauh, dan orang kehilangan konteks.",
      commonMistakes: [
        "Memakai dialog untuk hal yang tidak mendesak.",
        "Menaruh form panjang di lembar bawah.",
        "Hanya bisa ditutup dengan mengusap.",
        "Menumpuk lembar di atas lembar.",
      ],
      designerMahal: "Designer mahal menghitung gangguan. Setiap kali menutup layar orang, mereka memastikan alasannya sepadan.",
      miniDemo: {
        type: "buttonstate",
        title: "Coba keadaan tombolnya",
        description: "Tekan, tahan, dan nonaktifkan. Tombol di dalam lembar bawah butuh semua keadaan ini juga.",
      },
      practice: [
        "Rancang lembar bawah untuk memilih ukuran dan warna baju.",
        "Cari 3 dialog di aplikasimu yang sebenarnya cukup jadi lembar bawah.",
        "Tulis ulang dialog hapus supaya tombolnya menyebut akibatnya.",
      ],
      checklist: [
        "Wadah yang dipilih sepadan dengan pentingnya isi.",
        "Ada judul dan tombol tutup.",
        "Tombol utama dekat jempol.",
        "Posisi gulir di belakangnya tidak hilang.",
      ],
      quiz: [
        {
          q: "Orang menekan “Hapus semua foto”. Wadah yang paling pas?",
          options: [
            "Bottom sheet berisi tips foto",
            "Halaman baru berisi form",
            "Langsung hapus tanpa bertanya",
            "Dialog yang menyebut akibatnya, dengan tombol “Hapus 214 foto”",
          ],
          answer: 3,
          explain: "Keputusannya berat dan sulit dibatalkan, jadi layak mengganggu.",
        },
        {
          q: "Isi data 4 penumpang, masing-masing 5 kolom. Pakai apa?",
          options: ["Dialog", "Bottom sheet", "Halaman baru", "Tooltip"],
          answer: 2,
          explain: "Tugas panjang butuh ruang dan perhatian penuh. Kalau di lembar bawah, sekali salah usap semuanya bisa hilang.",
        },
        {
          q: "Kenapa lembar bawah tetap perlu tombol tutup?",
          options: [
            "Tidak semua orang tahu atau bisa mengusap untuk menutup",
            "Supaya terlihat penuh",
            "Karena aturan warna",
            "Agar lembarnya lebih tinggi",
          ],
          answer: 0,
          explain: "Gestur itu bonus. Jalan keluar yang terlihat adalah kebutuhan.",
        },
      ],
    },
  ],
  checklist: [
    "Memahami thumb zone dan menerapkannya.",
    "Bisa merancang navigasi mobile yang jelas.",
    "Bisa membuat onboarding dan form mobile yang ringan.",
    "Merancang semua state untuk mobile.",
  ],
  project: {
    title: "Mobile App End-to-End",
    brief: "Desain aplikasi mobile 15 layar mencakup onboarding, navigasi utama, form, serta empty & error state.",
    deliverables: [
      "Onboarding 4 layar.",
      "Navigasi utama + 8-10 layar inti.",
      "Form mobile dengan validasi inline.",
      "Empty state & error state.",
    ],
  },
};
