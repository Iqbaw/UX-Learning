import type { Module } from "@/lib/types";

export const m10: Module = {
  id: "m10",
  slug: "developer-handoff",
  title: "Collaboration with Developer",
  month: 10,
  level: "Mahir",
  tagline: "Desainmu dibangun persis seperti yang kamu maksud.",
  description: "Desain baru berguna setelah dibangun. Kamu belajar menyerahkan desain tanpa bikin orang menebak, dan memahami HTML serta CSS secukupnya.",
  goal: "Kamu bisa bekerja sama dengan developer dari hari pertama sampai rilis.",
  learningGoals: [
    "Menyiapkan handoff yang jelas dan lengkap.",
    "Menulis anotasi perilaku responsif dan state.",
    "Memahami dasar HTML, CSS, dan Tailwind.",
    "Berpikir dalam komponen seperti developer.",
  ],
  illustrationType: "handoff",
  estimatedHours: 15,
  skills: ["handoff", "designSystem"],
  lessons: [
    {
      id: "m10l1",
      title: "Handoff: Menyerahkan Desain Tanpa Bikin Orang Menebak",
      objective: "Menyerahkan desain agar developer bisa membangun tanpa banyak menebak.",
      estimatedMinutes: 24,
      hook: "Kamu kirim satu gambar ke developer. Seminggu kemudian hasilnya jadi, dan di ponsel kecil judulnya terpotong. “Lho, di gambarnya kan tidak begitu.” Gambarnya memang tidak bilang apa-apa soal itu.",
      analogy: "Handoff itu seperti menitip belanja. “Beli ayam” bisa pulang jadi ayam hidup. “Paha ayam setengah kilo, kalau habis ganti dada” tidak akan salah.",
      sections: [
        {
          heading: "Yang tidak kelihatan di gambar",
          body: "Gambar hanya menunjukkan satu saat, di satu ukuran, dengan isi yang ideal. Developer butuh sisanya.",
          list: [
            "Apa yang terjadi di layar sempit?",
            "Kalau namanya 40 huruf, dipotong atau turun baris?",
            "Bagaimana saat memuat, kosong, dan gagal?",
            "Setelah ditekan, pindah ke mana dan seberapa cepat?",
          ],
        },
        {
          heading: "Catatan di tempatnya",
          body: "Tulis catatan langsung di sebelah desainnya, diberi nomor. Bukan di dokumen terpisah yang tidak pernah dibuka. Satu catatan satu keputusan, misalnya: “3. Judul maksimal 2 baris, sisanya jadi titik-titik.”",
        },
        {
          heading: "Ngobrol sebelum selesai",
          body: "Tunjukkan desain setengah jadi ke developer. Pertanyaan “ini susah nggak?” di hari kedua bisa menghemat seminggu. Sering kali mereka punya cara yang lebih sederhana dengan hasil yang hampir sama.",
        },
        {
          heading: "Cek hasil dengan ramah",
          body: "Setelah jadi, bandingkan dengan desainnya. Kumpulkan temuan jadi satu daftar, sertakan tangkapan layar, dan bedakan mana yang wajib dan mana yang bagus kalau sempat. “Jarak judul di ponsel harusnya 16, sekarang 28” lebih menolong daripada “kok beda ya”.",
        },
      ],
      steps: {
        title: "Menyiapkan handoff kartu artikel",
        items: [
          "Siapkan tiga lebar: 360, 768, dan 1280.",
          "Isi dengan data yang jahat: judul sangat panjang, tanpa foto, penulis bernama tiga kata.",
          "Beri lima catatan bernomor untuk hal yang tidak terlihat.",
          "Ajak developer membaca bersama 15 menit. Setiap pertanyaan yang muncul jadi catatan baru.",
        ],
      },
      takeaways: [
        "Tulis semua yang tidak terlihat di gambar.",
        "Uji desain dengan isi yang panjang dan yang kosong.",
        "Libatkan developer sebelum desainnya selesai.",
      ],
      goodExample: "Handoff dashboard dengan anotasi reflow tiap breakpoint, daftar state komponen, dan token warna, sehingga developer tidak perlu menebak.",
      badExample: "Mengirim screenshot tunggal tanpa anotasi, lalu kecewa karena developer salah menebak perilaku responsif.",
      commonMistakes: [
        "Hanya mengirim gambar tanpa spec.",
        "Tidak menjelaskan perilaku responsif.",
        "Melewatkan state interaktif.",
        "QA yang menyalahkan, bukan menyelesaikan.",
      ],
      designerMahal: "Designer mahal memperlakukan developer sebagai partner, bukan tukang. Mereka berkomunikasi jelas karena tahu produk dibangun bersama.",
      miniDemo: {
        type: "none",
        title: "Buat handoff checklist",
        description: "Susun daftar hal yang harus disertakan di setiap handoff.",
      },
      practice: [
        "Buat handoff lengkap untuk 1 halaman dashboard.",
        "Tulis anotasi responsif dan state untuk 3 komponen.",
        "Susun design QA checklist.",
      ],
      checklist: [
        "Handoff mencakup ukuran, token, dan perilaku.",
        "Anotasi responsif dan state lengkap.",
        "Komponen rapi dan ber-token untuk Dev Mode.",
        "Punya design QA checklist.",
      ],
      quiz: [
        {
          q: "Developer bertanya, “Kalau fotonya tidak ada?” Artinya?",
          options: [
            "Developernya kurang teliti",
            "Fotonya harus selalu ada",
            "Pertanyaan itu bisa diabaikan",
            "Keadaan tanpa foto belum dirancang dan perlu ditambahkan",
          ],
          answer: 3,
          explain: "Data di dunia nyata tidak pernah selengkap di desain.",
        },
        {
          q: "Kapan waktu terbaik menunjukkan desain ke developer?",
          options: [
            "Setelah semuanya final",
            "Setelah produk dirilis",
            "Saat masih setengah jadi",
            "Hanya kalau ditanya",
          ],
          answer: 2,
          explain: "Perubahan masih murah, dan masukan teknis masih bisa dipakai.",
        },
        {
          q: "Mana catatan pengecekan yang paling membantu?",
          options: [
            "“Di lebar 360, tombol terpotong 12px di kanan. Lihat gambar 2. Wajib.”",
            "“Kok beda sama desain?”",
            "“Kurang rapi.”",
            "“Tolong dicek lagi semuanya.”",
          ],
          answer: 0,
          explain: "Ada tempat, ukuran, bukti, dan tingkat pentingnya.",
        },
      ],
    },
    {
      id: "m10l2",
      title: "HTML & CSS Secukupnya untuk Designer",
      objective: "Memahami medium tempat desain akan hidup agar lebih realistis dan komunikatif.",
      estimatedMinutes: 24,
      hook: "Kamu minta “kotaknya nempel di atas waktu digulir”. Developer bilang, “Oh, sticky.” Satu kata, lima menit, selesai. Tahu sedikit bahasa mereka menghemat banyak rapat.",
      analogy: "Kamu tidak perlu jadi tukang bangunan untuk merancang rumah. Tapi kalau tahu dinding mana yang menahan atap, kamu tidak akan menggambar jendela di sana.",
      sections: [
        {
          heading: "HTML adalah kerangka",
          body: "HTML menjelaskan benda itu apa: judul, paragraf, daftar, tombol, gambar. Ini penting karena mesin pencari dan pembaca layar membaca kerangka ini, bukan tampilannya. Tombol yang digambar sebagai kotak biasa akan terlihat seperti tombol, tapi tidak dikenali sebagai tombol.",
        },
        {
          heading: "CSS adalah penampilannya",
          body: "Hampir semua yang kamu atur di Figma ada padanannya.",
          list: [
            "Auto Layout: flexbox (display: flex).",
            "Jarak antar isi: gap.",
            "Ruang dalam: padding.",
            "Fill: flex: 1 atau width: 100%.",
            "Layout grid: CSS grid.",
          ],
        },
        {
          heading: "Berpikir dalam komponen",
          body: "Developer tidak membangun halaman, mereka membangun komponen lalu menyusunnya. Satu kartu punya isian yang bisa diganti (sering disebut props): judul, foto, status. Kalau kamu mendesain dengan cara yang sama, 20 kartu cukup dibangun sekali.",
        },
        {
          heading: "Yang murah dan yang mahal",
          body: "Mengganti warna saat disentuh itu murah. Animasi yang mengubah posisi dan transparansi juga ringan. Yang mahal: bentuk yang berubah mengikuti isi secara tak terduga, efek buram besar yang bergerak, dan tata letak yang berbeda di tiap halaman. Boleh dipakai, asalkan sepadan.",
        },
      ],
      steps: {
        title: "Membedah kartu jadi komponen",
        items: [
          "Ambil 20 kartu yang kamu desain. Tandai yang sama dan yang berbeda.",
          "Yang berbeda jadi props: judul, harga, foto, status diskon.",
          "Yang sama jadi komponen: ukuran, jarak, sudut, posisi tombol.",
          "Tulis satu baris untuk developer: “KartuProduk: judul, harga, foto, diskon (opsional)”. Selesai, 20 desain jadi satu.",
        ],
      },
      takeaways: [
        "HTML menjelaskan bendanya, CSS mengatur rupanya.",
        "Auto Layout di Figma kira-kira sama dengan flexbox.",
        "Pisahkan yang tetap dan yang berubah, lalu jadikan komponen.",
      ],
      goodExample: "Satu komponen kartu dengan isian judul, foto, dan status. Developer membangunnya sekali untuk semua kebutuhan.",
      badExample: "Setiap kartu digambar berbeda tanpa pola. Developer harus membangunnya satu per satu.",
      commonMistakes: [
        "Mendesain hal yang sulit/mahal dibangun tanpa sadar.",
        "Tidak berpikir dalam komponen reusable.",
        "Mengabaikan keterbatasan teknis.",
        "Memakai istilah berbeda dari developer.",
      ],
      designerMahal: "Designer mahal memahami medium tempat karyanya hidup. Mereka mendesain untuk dibangun, bukan hanya untuk dipajang.",
      miniDemo: {
        type: "buttonstate",
        title: "Lihat komponen & state",
        description: "Perhatikan bagaimana satu komponen punya banyak state.",
      },
      practice: [
        "Buat component documentation untuk 1 komponen (props + state).",
        "Pelajari dan tiru 1 layout sederhana dengan HTML/CSS dasar.",
        "Petakan 1 halaman menjadi daftar komponen reusable.",
      ],
      checklist: [
        "Memahami struktur HTML dan dasar CSS.",
        "Mengenali pola utilitas seperti Tailwind.",
        "Berpikir dalam komponen + state + props.",
        "Mempertimbangkan keterbatasan teknis.",
      ],
      quiz: [
        {
          q: "Padanan Auto Layout di CSS?",
          options: ["Border radius", "Font weight", "Flexbox", "Z-index"],
          answer: 2,
          explain: "Keduanya menata isi dengan arah, jarak, dan perataan.",
        },
        {
          q: "Kartu produk kadang punya label diskon, kadang tidak. Bagaimana menjelaskannya?",
          options: [
            "Satu komponen dengan label diskon yang opsional",
            "Dua komponen berbeda",
            "Satu komponen untuk tiap produk",
            "Label selalu tampil dengan tulisan “0%”",
          ],
          answer: 0,
          explain: "Satu komponen yang fleksibel lebih mudah dirawat.",
        },
        {
          q: "Kenapa tombol sebaiknya memang dibuat sebagai tombol di HTML?",
          options: [
            "Supaya warnanya lebih cerah",
            "Supaya filenya lebih kecil",
            "Supaya bisa diberi bayangan",
            "Supaya bisa dipakai lewat keyboard dan dikenali pembaca layar",
          ],
          answer: 3,
          explain: "Perilaku itu sudah bawaan dari elemen button.",
        },
      ],
    },
  ],
  checklist: [
    "Bisa menyiapkan handoff lengkap.",
    "Bisa menulis anotasi responsif dan state.",
    "Memahami dasar HTML/CSS/Tailwind.",
    "Berpikir dalam komponen reusable.",
  ],
  project: {
    title: "Handoff Package Profesional",
    brief: "Siapkan paket handoff untuk satu halaman dashboard: anotasi, dokumentasi komponen, dan QA checklist.",
    deliverables: [
      "Handoff 1 halaman dengan anotasi.",
      "Anotasi perilaku responsif + state.",
      "Component documentation.",
      "Design QA checklist.",
    ],
  },
};
