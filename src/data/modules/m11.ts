import type { Module } from "@/lib/types";

export const m11: Module = {
  id: "m11",
  slug: "ai-product-design",
  title: "AI Product Design",
  month: 11,
  level: "Mahir",
  tagline: "Merancang untuk mesin yang kadang keliru.",
  description: "Hasil AI tidak selalu sama dan tidak selalu benar. Kamu belajar merancang titik mulai, waktu tunggu, hasil yang bisa diubah, sumber, privasi, dan jalan kembali.",
  goal: "Kamu bisa merancang fitur AI yang jelas, jujur, dan tetap dalam kendali manusia.",
  learningGoals: [
    "Mendesain interaksi manusia-AI yang jelas.",
    "Membuat prompt input dan hasil yang mudah dipahami.",
    "Membangun trust lewat explainability dan privacy.",
    "Menangani error, regenerate, dan feedback dengan baik.",
  ],
  illustrationType: "ai",
  estimatedHours: 15,
  skills: ["productThinking", "uxThinking", "visualUI"],
  lessons: [
    {
      id: "m11l1",
      title: "Prompt, Menunggu & Hasil: Merancang Alur AI",
      objective: "Mendesain alur dari input ke hasil AI yang terasa terkendali.",
      estimatedMinutes: 26,
      hook: "Kolom kosong. Kursor berkedip. Tulisan di atasnya: “Tanya apa saja!” Justru karena bisa apa saja, kamu tidak tahu harus mulai dari mana.",
      analogy: "Anggap AI seperti asisten baru yang rajin tapi kadang terlalu percaya diri. Kamu akan memberinya contoh, melihat dulu hasil kerjanya, dan tidak langsung mengirimkannya ke klien.",
      sections: [
        {
          heading: "Beri titik mulai",
          body: "Tawarkan tiga atau empat contoh permintaan yang nyata dan bisa ditekan. “Ringkas rapat ini jadi 5 poin” mengajarkan dua hal sekaligus: apa yang bisa dilakukan dan cara memintanya. Sesuaikan contohnya dengan apa yang sedang dibuka orang.",
        },
        {
          heading: "Menunggu yang tidak bikin cemas",
          body: "AI bisa butuh beberapa detik sampai beberapa menit.",
          list: [
            "Beberapa detik: tampilkan hasilnya mengalir kata per kata.",
            "Belasan detik: tulis sedang mengerjakan apa, “Membaca 12 halaman…”.",
            "Lebih lama: biarkan orang pergi, lalu beri tahu kalau sudah selesai.",
            "Selalu ada tombol berhenti.",
          ],
        },
        {
          heading: "Hasil adalah draf",
          body: "Tampilkan hasil sebagai sesuatu yang bisa diubah, disalin, dan ditolak. Tombol “Pakai” dan “Ubah” lebih jujur daripada langsung mengganti pekerjaan orang. Kalau AI mengubah dokumen, tunjukkan bagian mana yang berubah dan beri jalan untuk membatalkannya.",
        },
        {
          heading: "Jujur soal kemungkinan salah",
          body: "Hasil AI bisa meyakinkan sekaligus keliru. Satu kalimat kecil di bawah kolom sering diabaikan. Lebih baik taruh peringatannya di tempat yang berisiko: di sebelah angka, tanggal, nama obat, atau kutipan hukum, ajak orang mengeceknya.",
        },
      ],
      steps: {
        title: "Merancang fitur “Balas email dengan AI”",
        items: [
          "Titik mulai: tiga tombol, “Setuju”, “Tolak dengan sopan”, “Minta waktu”.",
          "Menunggu: teks mengalir langsung di kotak balasan, ada tombol Berhenti.",
          "Hasil: berupa draf yang belum terkirim. Bisa diketik langsung, ada “Lebih pendek” dan “Lebih santai”.",
          "Pengaman: tombol kirim tetap ditekan manusia, dan tanggal dalam draf digarisbawahi untuk dicek.",
        ],
      },
      takeaways: [
        "Beri contoh yang bisa ditekan, jangan kolom kosong.",
        "Selama menunggu, tunjukkan apa yang sedang dikerjakan.",
        "Hasil AI adalah draf, manusia yang memutuskan.",
      ],
      goodExample: "Kolom permintaan ditemani contoh yang bisa ditekan, jadi orang langsung tahu bisa mulai dari mana.",
      badExample: "Kolom kosong bertuliskan “Tanya apa saja”. Orang bingung harus mengetik apa, lalu menutupnya.",
      commonMistakes: [
        "Menyajikan AI seolah selalu benar.",
        "Input kosong tanpa panduan prompt.",
        "Loading tanpa umpan balik.",
        "Hasil tidak bisa diedit atau dikoreksi.",
      ],
      designerMahal: "Designer mahal mendesain untuk ketidakpastian. Mereka memberi user kendali dan kejujuran, bukan ilusi kesempurnaan AI.",
      miniDemo: {
        type: "none",
        title: "Rancang AI flow",
        description: "Petakan input, loading, hasil, edit, dan regenerate.",
      },
      practice: [
        "Desain prompt input dengan contoh dan placeholder mengarahkan.",
        "Rancang loading state AI yang menenangkan.",
        "Buat tampilan hasil yang bisa diedit dan disalin.",
      ],
      checklist: [
        "AI tidak ditampilkan seolah selalu benar.",
        "Prompt input membantu user memulai.",
        "Loading memberi umpan balik jelas.",
        "Hasil bisa diedit dan dikoreksi.",
      ],
      quiz: [
        {
          q: "AI menulis balasan email. Mana perilaku yang paling aman?",
          options: [
            "Langsung terkirim supaya cepat",
            "Muncul sebagai draf yang bisa diubah sebelum dikirim",
            "Terkirim, lalu ada pemberitahuan",
            "Disimpan tanpa memberi tahu",
          ],
          answer: 1,
          explain: "Kesalahan AI masih bisa dicegat manusia.",
        },
        {
          q: "Proses butuh 40 detik. Tampilan menunggu terbaik?",
          options: [
            "Lingkaran berputar tanpa tulisan",
            "Layar membeku",
            "“Mohon tunggu”",
            "“Membaca dokumen, 8 dari 12 halaman” dengan tombol batal",
          ],
          answer: 3,
          explain: "Orang tahu ada kemajuan, dan tetap pegang kendali.",
        },
        {
          q: "Pengguna baru sering menutup fitur AI tanpa mengetik apa pun. Coba apa dulu?",
          options: [
            "Perbesar kolomnya",
            "Tampilkan contoh permintaan sesuai isi yang sedang dibuka",
            "Wajibkan menonton tutorial",
            "Ganti tulisan jadi “Ayo mulai!”",
          ],
          answer: 1,
          explain: "Hambatannya adalah tidak tahu harus meminta apa. Contoh langsung menjawabnya.",
        },
      ],
    },
    {
      id: "m11l2",
      title: "Percaya Secukupnya: Sumber, Privasi & Jalan Kembali",
      objective: "Membangun kepercayaan jangka panjang pada produk AI.",
      estimatedMinutes: 24,
      hook: "AI menjawab, “Obat ini aman diminum bersama kopi.” Kalimatnya rapi, nadanya yakin. Dari mana dia tahu? Tidak ada keterangan apa pun.",
      analogy: "Teman yang bilang “katanya sih begitu” dan teman yang menunjukkan resep dokternya sama-sama membantu. Tapi kamu tahu mana yang harus dicek lagi. AI perlu memberi petunjuk seperti itu.",
      sections: [
        {
          heading: "Tunjukkan asalnya",
          body: "Tautkan jawaban ke sumbernya, sedekat mungkin dengan kalimat yang didukungnya. Orang jarang mengeklik semuanya, tapi adanya sumber membuat pengecekan jadi mungkin. Kalau tidak ada sumber, katakan apa adanya.",
        },
        {
          heading: "Hati-hati dengan angka keyakinan",
          body: "“87% yakin” terdengar ilmiah, tapi sering tidak dipahami, dan belum tentu akurat. Kata-kata yang mengarahkan tindakan lebih berguna: “Tulisan tangannya kurang jelas, cek jumlahnya.”",
        },
        {
          heading: "Privasi di saat yang tepat",
          body: "Beri tahu sebelum orang mengunggah, bukan di halaman ketentuan. Cukup jawab empat hal.",
          list: [
            "Apa yang dikirim?",
            "Disimpan berapa lama?",
            "Dipakai untuk melatih AI atau tidak?",
            "Bagaimana cara menghapusnya?",
          ],
        },
        {
          heading: "Gagal dengan jalan keluar",
          body: "Saat hasilnya meleset, orang butuh pilihan: perbaiki permintaan, coba lagi, atau kerjakan sendiri. Simpan permintaan yang sudah diketik. Dan pastikan selalu ada cara manual, supaya pekerjaan tidak berhenti saat AI-nya bermasalah.",
        },
        {
          heading: "Masukan yang tidak membebani",
          body: "Jempol naik atau turun sudah cukup. Kalau orang menekan turun, tawarkan dua atau tiga alasan singkat, dan boleh dilewati. Jangan menahan orang yang sudah kesal dengan survei panjang.",
        },
      ],
      steps: {
        title: "Memperbaiki fitur baca struk otomatis",
        items: [
          "Tandai bagian yang meragukan: jumlah “Rp1_8.000” diberi warna dan tulisan “cek angka ini”.",
          "Tampilkan foto struknya di samping hasil, supaya bisa dibandingkan.",
          "Sebelum foto pertama, tulis: “Foto diproses untuk membaca angka, lalu dihapus dalam 24 jam.” Tulis hanya kalau memang begitu.",
          "Sediakan tombol “Isi manual” yang selalu terlihat.",
        ],
      },
      takeaways: [
        "Sumber ditaruh dekat klaimnya.",
        "Beri tahu soal data sebelum orang mengunggah.",
        "Selalu ada cara manual kalau AI-nya gagal.",
      ],
      goodExample: "Jawaban disertai sumber, bagian yang meragukan ditandai, dan selalu ada cara mengerjakannya sendiri.",
      badExample: "Jawaban terdengar yakin tanpa sumber, tanpa tanda bagian yang meragukan, dan tanpa jalan keluar.",
      commonMistakes: [
        "Tidak ada jalan keluar saat hasil buruk.",
        "Privacy notice penuh jargon.",
        "Tidak ada feedback loop.",
        "Menyembunyikan keterbatasan AI.",
      ],
      designerMahal: "Designer mahal tahu trust dibangun pelan dan hancur cepat. Mereka melindungi kepercayaan user lewat transparansi dan kendali.",
      miniDemo: {
        type: "none",
        title: "Rancang feedback UX",
        description: "Desain pola helpful/not helpful dan regenerate.",
      },
      practice: [
        "Tambah explainability/sumber pada hasil AI.",
        "Tulis privacy notice singkat dan jelas.",
        "Desain error recovery dan feedback helpful/not helpful.",
      ],
      checklist: [
        "Ada explainability atau confidence bila relevan.",
        "Privacy disampaikan jelas dengan kontrol.",
        "Selalu ada jalan keluar dari hasil buruk.",
        "Ada feedback loop yang ringan.",
      ],
      quiz: [
        {
          q: "AI ragu membaca satu angka di struk. Tampilan yang paling membantu?",
          options: [
            "Tandai angka itu dan ajak pengguna mengeceknya",
            "Tulis “Keyakinan 71%” di pojok",
            "Diam saja dan isi tebakannya",
            "Kosongkan seluruh hasil",
          ],
          answer: 0,
          explain: "Orang langsung tahu bagian mana yang perlu diperiksa.",
        },
        {
          q: "Kapan pemberitahuan privasi paling berguna?",
          options: [
            "Di halaman ketentuan",
            "Setelah hasil keluar",
            "Tepat sebelum orang mengunggah dokumennya",
            "Lewat email sebulan kemudian",
          ],
          answer: 2,
          explain: "Di saat itulah orang masih bisa memutuskan.",
        },
        {
          q: "AI gagal dua kali. Apa yang wajib ada di layar?",
          options: [
            "Animasi yang lebih lucu",
            "Cara mengerjakannya secara manual",
            "Tombol beri bintang",
            "Penjelasan teknis penyebabnya",
          ],
          answer: 1,
          explain: "Tujuan pengguna adalah pekerjaannya selesai, bukan AI-nya berhasil.",
        },
      ],
    },
  ],
  checklist: [
    "Bisa mendesain prompt UX yang membantu.",
    "Merancang loading dan hasil AI yang terkendali.",
    "Membangun trust lewat transparansi dan privacy.",
    "Menangani error, regenerate, dan feedback.",
  ],
  project: {
    title: "AI Assistant End-to-End",
    brief: "Desain asisten AI lengkap: prompt input, loading, hasil, edit, regenerate, save, feedback, dan privacy notice.",
    deliverables: [
      "Prompt input + loading state.",
      "Tampilan hasil yang bisa diedit + regenerate.",
      "Save & feedback helpful/not helpful.",
      "Privacy notice yang jelas.",
    ],
  },
};
