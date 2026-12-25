import type { Module } from "@/lib/types";

export const m1: Module = {
  id: "m1",
  slug: "fondasi-visual-ui",
  title: "Fondasi Visual UI",
  month: 1,
  level: "Pemula",
  tagline: "Bikin tampilan rapi, dan tahu kenapa rapi.",
  description: "Modul pertama untuk melatih mata. Kamu belajar kenapa sebuah tampilan terasa rapi atau berantakan lewat huruf, jarak, dan warna, lalu memilih gaya visual yang cocok dengan produknya.",
  goal: "Kamu bisa membuat tampilan yang rapi dan menjelaskan alasannya.",
  learningGoals: [
    "Membedakan UI yang rapi dan UI yang berantakan beserta alasannya.",
    "Menyusun hierarki tipografi yang membuat user tahu harus membaca apa dulu.",
    "Menggunakan sistem spacing 4pt/8pt secara konsisten.",
    "Membangun palet warna yang membantu prioritas, bukan sekadar cantik.",
    "Memilih gaya visual yang cocok dan belajar dari referensi tanpa menjiplak.",
  ],
  illustrationType: "typography",
  estimatedHours: 16,
  skills: ["visualUI"],
  lessons: [
    {
      id: "m1l1",
      title: "Hierarki Tipografi: Bikin Mata Tahu Harus Baca Apa Dulu",
      objective: "Menyusun hierarki teks sehingga informasi penting langsung tertangkap dalam 1 detik pertama.",
      estimatedMinutes: 25,
      hook: "Kamu buka menu di warung makan. Semua tulisan sama besar, sama tebal, sama hitam. Sepuluh detik kemudian kamu masih belum tahu harganya. Layar aplikasi tanpa hierarki rasanya persis seperti itu.",
      analogy: "Bayangkan halaman depan koran. Judul besar menarikmu, subjudul meyakinkanmu, isi berita kamu baca kalau memang tertarik. Tidak ada yang menyuruhmu membaca urut begitu. Ukuran hurufnyalah yang menuntun.",
      sections: [
        {
          heading: "Hierarki itu urutan, bukan hiasan",
          body: "Hierarki berarti ada teks yang dilihat pertama, kedua, dan ketiga. Sebelum memilih font, tanyakan dulu: kalau orang cuma sempat melihat layar ini satu detik, apa yang harus dia tahu? Jawabannya jadi teks paling menonjol. Sisanya mengalah.",
        },
        {
          heading: "Empat alat untuk mengatur urutan",
          body: "Kamu tidak harus selalu membesarkan huruf. Ada empat alat, dan sering kali satu saja sudah cukup.",
          list: [
            "Ukuran: harga 32px di samping keterangan 14px langsung menang.",
            "Ketebalan: satu kata tebal di tengah kalimat biasa langsung ketemu.",
            "Warna: teks hitam terasa utama, teks abu-abu terasa pendukung.",
            "Jarak: teks yang diberi ruang kosong di sekelilingnya terlihat lebih penting.",
          ],
        },
        {
          heading: "Skala ukuran yang aman untuk mulai",
          body: "Jangan memilih ukuran satu per satu sambil mengira-ngira. Tentukan 4 atau 5 ukuran di awal, lalu pakai itu saja di seluruh aplikasi.",
          list: [
            "Judul halaman: 28 sampai 40px, tebal.",
            "Judul bagian: 20 sampai 24px, agak tebal.",
            "Isi: 16px dengan jarak baris 1,5.",
            "Keterangan kecil: 13 atau 14px, warna lebih redup.",
          ],
        },
        {
          heading: "Jarak baris dan panjang baris",
          body: "Teks yang rapat bikin orang salah baris. Untuk paragraf, pakai jarak baris sekitar 1,5 kali ukuran huruf. Untuk judul besar cukup 1,1 sampai 1,2 supaya barisnya terasa satu kesatuan. Jaga juga panjang baris di kisaran 45 sampai 75 karakter supaya mata tidak capek bolak-balik.",
        },
      ],
      steps: {
        title: "Memperbaiki kartu harga dalam 4 langkah",
        items: [
          "Tulis semua isinya dulu: nama paket, harga, 3 manfaat, tombol. Semuanya 16px biasa.",
          "Pilih pemenangnya. Orang datang untuk tahu harga, jadi harga naik ke 36px tebal.",
          "Turunkan yang lain. Nama paket jadi 14px, manfaat tetap 16px dengan warna sedikit redup.",
          "Uji dengan menyipitkan mata. Kalau yang masih kelihatan adalah harga dan tombol, hierarkinya sudah jadi.",
        ],
      },
      takeaways: [
        "Tentukan satu hal terpenting di tiap layar sebelum mengatur ukuran.",
        "Cukup 4 sampai 5 ukuran huruf untuk satu aplikasi.",
        "Sipitkan mata: yang masih terlihat itulah yang dibaca orang duluan.",
      ],
      goodExample: "Pricing card dengan nama paket kecil di atas, harga besar dan tebal sebagai fokus, lalu daftar benefit body 16px, dan satu tombol CTA berwarna solid. Mata langsung jatuh ke harga lalu ke tombol.",
      badExample: "Pricing card di mana nama paket, harga, dan semua benefit berukuran sama besar dengan 3 jenis font weight acak. Mata bingung harus mulai dari mana, dan tombol tenggelam di antara teks.",
      commonMistakes: [
        "Semua teks dibuat sama besar sehingga tidak ada fokus.",
        "Terlalu banyak font weight (bold, semibold, medium dipakai acak).",
        "Line height terlalu sempit sehingga paragraf terasa padat dan sesak.",
        "Contrast judul dan body kurang sehingga keduanya terlihat datar.",
      ],
      designerMahal: "Designer pemula bertanya: ukuran font berapa yang bagus? Designer mahal bertanya: keputusan apa yang harus user ambil di layar ini, dan bagaimana tipografi mempercepat keputusan itu?",
      miniDemo: {
        type: "typography",
        title: "Coba di Playground: Tipografi",
        description: "Atur size, weight, dan line-height lalu lihat kapan hierarchy mulai terasa jelas.",
      },
      practice: [
        "Buat pricing card dengan 3 level hierarki (nama paket, harga, benefit).",
        "Ambil 1 artikel dan susun ulang menjadi judul, subjudul, body, dan caption.",
        "Duplikat header aplikasi favoritmu dan tiru skala tipografinya.",
      ],
      checklist: [
        "H1 terlihat paling penting dalam 1 detik pertama.",
        "Body nyaman dibaca dengan line-height minimal 1.5.",
        "Spacing antar teks konsisten dan mengelompokkan informasi.",
        "CTA terlihat jelas dan tidak tenggelam.",
      ],
      quiz: [
        {
          q: "Di halaman detail produk, harga sudah 32px tapi tetap tenggelam. Semua teks lain juga tebal. Apa perbaikan pertama?",
          options: [
            "Memperbesar harga jadi 64px",
            "Memberi harga warna merah dan garis bawah",
            "Menipiskan teks lain supaya harga jadi satu-satunya yang menonjol",
            "Menambah ikon di sebelah harga",
          ],
          answer: 2,
          explain: "Menonjol itu relatif. Kalau semuanya tebal, tidak ada yang tebal. Menurunkan yang lain biasanya lebih rapi daripada menaikkan satu.",
        },
        {
          q: "Apa gunanya menyipitkan mata saat mengecek desain?",
          options: [
            "Melihat elemen mana yang paling dulu menarik perhatian",
            "Mengecek apakah warnanya cukup cerah",
            "Memastikan font-nya sudah benar",
            "Menguji ukuran layar ponsel",
          ],
          answer: 0,
          explain: "Saat detail kabur, yang tersisa cuma bobot visual. Itulah urutan baca yang sebenarnya.",
        },
        {
          q: "Paragraf isi 16px terasa sesak dan sering salah baris. Mana yang paling mungkin jadi penyebab?",
          options: [
            "Ukuran hurufnya terlalu besar",
            "Judulnya terlalu tebal",
            "Warna hurufnya terlalu gelap",
            "Jarak barisnya terlalu rapat, misalnya 1,1",
          ],
          answer: 3,
          explain: "Isi butuh jarak baris sekitar 1,5. Angka 1,1 hanya cocok untuk judul besar.",
        },
      ],
    },
    {
      id: "m1l2",
      title: "Jarak & Grid 8pt: Rahasia Tampilan yang Terasa Rapi",
      objective: "Menggunakan sistem spacing konsisten supaya layout terasa rapi tanpa harus 'jago menggambar'.",
      estimatedMinutes: 22,
      hook: "Dua kartu isinya sama persis: foto, judul, harga, tombol. Yang satu terasa seperti aplikasi besar, yang satu seperti tugas sekolah. Bedanya sering kali cuma jarak.",
      analogy: "Jarak bekerja seperti cara orang duduk di kafe. Yang duduk berdekatan pasti satu rombongan, yang berjauhan pasti orang lain. Kamu tahu itu tanpa bertanya. Mata membaca layar dengan cara yang sama.",
      sections: [
        {
          heading: "Dekat berarti satu kelompok",
          body: "Aturan paling penting soal jarak: hal yang berhubungan didekatkan, hal yang berbeda dijauhkan. Label harus lebih dekat ke kolom isiannya sendiri daripada ke kolom di atasnya. Kalau jaraknya sama semua, orang harus menebak label itu milik siapa.",
        },
        {
          heading: "Pakai kelipatan 8",
          body: "Supaya tidak menebak 13px atau 17px, batasi pilihanmu ke kelipatan 8, dan 4 untuk yang kecil. Pilihan yang sedikit bikin keputusan cepat dan hasilnya otomatis senada.",
          list: [
            "4px: ikon dengan tulisannya.",
            "8px: judul dengan keterangannya.",
            "16px: ruang di dalam kartu kecil.",
            "24 atau 32px: ruang di dalam kartu besar, atau antar kartu.",
            "48 sampai 96px: antar bagian halaman.",
          ],
        },
        {
          heading: "Padding dan margin",
          body: "Padding adalah ruang di dalam kotak, dari isi ke tepi. Margin adalah ruang di luar kotak, dari kotak ke tetangganya. Kesalahan yang sering terjadi: ruang dalam kartu lebih sempit daripada jarak antar isinya, sehingga isinya terasa mau tumpah.",
        },
        {
          heading: "Ruang kosong itu bekerja",
          body: "Pemula sering takut layar terlihat kosong, lalu mengisinya. Padahal ruang kosong membuat satu tombol atau satu angka terasa penting. Kalau ragu, coba gandakan jarak antar bagian, lalu lihat lagi. Hampir selalu hasilnya lebih tenang.",
        },
      ],
      steps: {
        title: "Merapikan kartu produk yang berantakan",
        items: [
          "Ukur semua jarak yang ada. Catat, misalnya 19, 11, 7, 14.",
          "Kelompokkan isinya: gambar, lalu info (judul dan harga), lalu aksi (tombol).",
          "Di dalam kelompok pakai 8px. Antar kelompok pakai 16px.",
          "Ruang di dalam kartu samakan di semua sisi, misalnya 24px. Selesai, tanpa mengubah warna sedikit pun.",
        ],
      },
      takeaways: [
        "Yang berhubungan didekatkan, yang berbeda dijauhkan.",
        "Pakai kelipatan 8 supaya tidak perlu menebak.",
        "Jarak antar kelompok harus lebih besar daripada jarak di dalam kelompok.",
      ],
      goodExample: "Card dengan padding 24px konsisten, jarak antar elemen kelipatan 8px, dan jarak antar card 16px. Semua terasa selaras dan tenang.",
      badExample: "Card dengan padding 19px di atas, 11px di bawah, jarak antar elemen 7px dan 14px bergantian. Terlihat 'hampir rapi' tapi terasa mengganggu.",
      commonMistakes: [
        "Spacing acak tanpa sistem (angka ganjil sembarangan).",
        "Padding tidak simetris padahal seharusnya seimbang.",
        "Memadatkan elemen karena takut 'kosong'.",
        "Jarak antar section sama dengan jarak antar elemen dalam section.",
      ],
      designerMahal: "Designer mahal tidak menebak jarak. Mereka punya sistem spacing, jadi setiap keputusan bisa diulang, dijelaskan, dan diserahkan ke developer tanpa kebingungan.",
      miniDemo: {
        type: "spacing",
        title: "Coba Spacing Playground",
        description: "Geser padding dan aktifkan grid 8pt untuk merasakan kapan layout jadi rapi.",
      },
      practice: [
        "Ambil 1 card berantakan dan perbaiki semua spacing ke kelipatan 8.",
        "Buat sistem spacing token: xs, sm, md, lg, xl.",
        "Redesign list item agar jarak antar grup terlihat jelas.",
      ],
      checklist: [
        "Semua jarak memakai kelipatan 4 atau 8.",
        "Padding di dalam komponen simetris dan konsisten.",
        "Jarak antar section lebih besar dari jarak antar elemen.",
        "Ada white space yang cukup, tidak terasa padat.",
      ],
      quiz: [
        {
          q: "Label “Email” berjarak 16px ke kolomnya dan 16px ke kolom di atasnya. Apa masalahnya?",
          options: [
            "Angka 16 bukan kelipatan 8",
            "Orang harus menebak label itu milik kolom yang mana",
            "Labelnya jadi terlalu kecil",
            "Tidak ada masalah, jaraknya sudah konsisten",
          ],
          answer: 1,
          explain: "Konsisten saja tidak cukup. Label harus jelas lebih dekat ke pasangannya, misalnya 8px ke bawah dan 24px ke atas.",
        },
        {
          q: "Deret jarak mana yang mengikuti sistem 8pt?",
          options: ["10, 15, 25, 35", "7, 13, 21, 30", "9, 18, 27, 36", "8, 16, 24, 32"],
          answer: 3,
          explain: "Semuanya kelipatan 8. Untuk detail kecil, 4px juga boleh.",
        },
        {
          q: "Kartumu terasa sesak padahal isinya sedikit. Apa yang dicoba lebih dulu?",
          options: [
            "Mengecilkan huruf",
            "Menambah ruang di dalam kartu",
            "Mengganti warna latar",
            "Menambah garis pemisah",
          ],
          answer: 1,
          explain: "Rasa sesak datang dari kurangnya ruang. Mengecilkan huruf hanya memindahkan masalah ke keterbacaan.",
        },
      ],
    },
    {
      id: "m1l3",
      title: "Warna & Komponen Dasar: Sedikit Warna, Jelas Maksudnya",
      objective: "Membangun palet warna fungsional dan memahami anatomi komponen UI inti.",
      estimatedMinutes: 28,
      hook: "Lampu lalu lintas cuma punya tiga warna, dan semua orang langsung paham. Coba bayangkan kalau lampunya sepuluh warna. Itulah yang terjadi di banyak dashboard buatan pemula.",
      analogy: "Anggap warna utama seperti suara keras di ruangan. Kalau satu orang yang berteriak, semua menoleh. Kalau semua orang berteriak, yang terdengar cuma bising.",
      sections: [
        {
          heading: "Beri setiap warna satu tugas",
          body: "Mulai dari abu-abu untuk hampir semuanya. Lalu tambahkan satu warna utama, khusus untuk hal yang bisa atau perlu diklik. Patokan yang gampang diingat: 60% warna netral, 30% warna pendukung, 10% warna utama. Bukan hukum, tapi cukup untuk mencegah layar jadi pelangi.",
        },
        {
          heading: "Pastikan teksnya terbaca",
          body: "Kontras adalah selisih terang antara teks dan latarnya. Patokan WCAG level AA: minimal 4,5 banding 1 untuk teks biasa, dan 3 banding 1 untuk teks besar. Abu-abu muda di atas putih memang terlihat elegan di layarmu, tapi hilang di bawah matahari.",
        },
        {
          heading: "Warna status selalu ditemani kata",
          body: "Sebagian orang sulit membedakan merah dan hijau. Jadi jangan pernah membiarkan warna bicara sendirian.",
          list: [
            "Hijau, ditambah ikon centang dan kata “Berhasil”.",
            "Kuning, ditambah kata “Menunggu”.",
            "Merah, ditambah penjelasan apa yang salah.",
            "Biru untuk info biasa.",
          ],
        },
        {
          heading: "Komponen punya banyak keadaan",
          body: "Tombol bukan cuma satu gambar. Ia punya hidup sendiri: diam, disentuh, ditekan, sedang memproses, dan tidak aktif. Kalau kamu cuma menggambar keadaan diam, developer terpaksa mengarang sisanya.",
        },
      ],
      steps: {
        title: "Membersihkan dashboard yang warna-warni",
        items: [
          "Ubah semuanya jadi abu-abu. Ya, semuanya.",
          "Cari satu aksi terpenting di layar itu, misalnya “Buat laporan”. Beri warna utama.",
          "Kembalikan warna status, lengkap dengan kata dan ikon.",
          "Cek kontras tiap teks di Playground. Yang kurang dari 4,5 digelapkan.",
        ],
      },
      takeaways: [
        "Mulai dari abu-abu, lalu tambahkan warna hanya kalau ada tugasnya.",
        "Teks biasa butuh kontras minimal 4,5 banding 1.",
        "Warna status harus ditemani kata atau ikon.",
      ],
      goodExample: "Dashboard dengan 1 warna brand biru untuk aksi utama, netral abu untuk teks dan border, hijau hanya pada badge 'selesai'. Tenang dan jelas.",
      badExample: "Dashboard dengan tombol merah, judul ungu, badge oranye, dan link hijau di satu layar. Mata lelah dan tidak tahu mana yang harus diklik.",
      commonMistakes: [
        "Memakai terlalu banyak warna sehingga tidak ada fokus.",
        "Mengandalkan warna saja untuk status (buruk untuk buta warna).",
        "Kontras teks terlalu rendah.",
        "Melupakan state disabled dan loading pada tombol.",
      ],
      designerMahal: "Designer pemula bertanya: warna apa yang bagus? Designer mahal bertanya: warna apa yang paling membantu user memahami prioritas dan mengambil keputusan?",
      miniDemo: {
        type: "buttonstate",
        title: "Coba Component State Simulator",
        description: "Lihat bagaimana button dan input berubah pada tiap state.",
      },
      practice: [
        "Buat palet warna: 1 primary, 1 secondary, 1 accent, 4 netral, 4 status.",
        "Bangun 10 komponen UI dasar dengan semua state-nya.",
        "Duplikat 5 screen aplikasi bagus dan analisis pemakaian warnanya.",
      ],
      checklist: [
        "Hanya ada satu warna aksi utama yang dominan.",
        "Kontras teks utama memenuhi minimal 4.5:1.",
        "Setiap status punya ikon/label, bukan hanya warna.",
        "Semua tombol punya state hover, pressed, dan disabled.",
      ],
      quiz: [
        {
          q: "Di satu layar ada tombol merah, ungu, dan hijau yang semuanya aksi biasa. Apa akibatnya?",
          options: [
            "Orang tidak tahu tombol mana yang utama",
            "Layarnya jadi lebih lambat",
            "Kontrasnya pasti gagal",
            "Tidak ada, selama warnanya cantik",
          ],
          answer: 0,
          explain: "Warna yang kuat dipakai untuk menunjuk prioritas. Kalau semua ditunjuk, tidak ada yang terpilih.",
        },
        {
          q: "Status pesanan cuma dibedakan titik merah dan titik hijau. Perbaikan terbaik?",
          options: [
            "Buat titiknya lebih besar",
            "Ganti hijau jadi biru saja",
            "Tambahkan kata “Gagal” dan “Terkirim” di samping titiknya",
            "Beri animasi berkedip pada titik merah",
          ],
          answer: 2,
          explain: "Kata bisa dibaca semua orang, termasuk yang sulit membedakan warna dan yang memakai pembaca layar.",
        },
        {
          q: "Tombol “Bayar” ditekan, lalu tidak terjadi apa-apa selama 3 detik. Keadaan apa yang lupa dirancang?",
          options: [
            "Keadaan hover",
            "Keadaan sedang memproses (loading)",
            "Keadaan kosong (empty)",
            "Keadaan fokus",
          ],
          answer: 1,
          explain: "Tanpa tanda sedang diproses, orang akan menekan berkali-kali. Untuk pembayaran, itu berbahaya.",
        },
      ],
    },
    {
      id: "m1l4",
      title: "Memilih Gaya Visual & Meniru dengan Benar",
      objective: "Memilih gaya visual yang cocok dengan produknya, dan belajar dari referensi tanpa menjiplak.",
      estimatedMinutes: 24,
      hook: "Kamu lihat desain keren di internet: tombol kaca, warna menyala, sudut membulat. Kamu tempel gaya itu ke aplikasi bank. Hasilnya keren, tapi entah kenapa kamu sendiri ragu menaruh uang di sana.",
      analogy: "Gaya visual itu seperti pakaian. Jas bagus, celana pendek juga bagus. Yang bikin aneh adalah jas di pantai dan celana pendek di ruang sidang.",
      sections: [
        {
          heading: "Gaya membawa pesan",
          body: "Sebelum membaca satu kata pun, orang sudah punya perasaan soal produkmu. Sudut membulat dan warna cerah terasa santai. Garis tegas dan warna tenang terasa serius. Jadi pertanyaannya bukan “gaya apa yang lagi tren?”, tapi “orang harus merasa apa di sini?”.",
        },
        {
          heading: "Beberapa gaya yang sering kamu temui",
          body: "Tidak ada yang paling benar. Masing-masing punya tempat dan risikonya.",
          list: [
            "Flat: bentuk sederhana, warna rata. Aman untuk hampir semua produk, tapi bisa terasa datar.",
            "Neumorphism: tombol seperti timbul dari latar. Halus, tapi kontrasnya sering terlalu rendah.",
            "Glassmorphism: panel seperti kaca buram. Cantik di atas gambar, susah dibaca kalau latarnya ramai.",
            "Brutalism: garis tebal, warna keras. Berkarakter, tapi melelahkan untuk aplikasi yang dipakai tiap hari.",
          ],
        },
        {
          heading: "Meniru untuk belajar, bukan untuk mengaku",
          body: "Menyalin satu layar bagus sampai mirip adalah latihan paling cepat, sama seperti musisi memainkan lagu orang. Simpan hasilnya untuk diri sendiri. Untuk karya sungguhan, ambil prinsipnya: kenapa jaraknya segitu, kenapa cuma satu warna. Bukan gambarnya.",
        },
        {
          heading: "Ambil dari banyak sumber",
          body: "Kalau referensimu satu, hasilnya jiplakan. Kalau referensimu lima dan tiap referensi kamu ambil satu hal saja, hasilnya mulai jadi milikmu. Misalnya tata letak dari aplikasi musik, cara menampilkan angka dari aplikasi bank, dan nada tulisan dari toko langgananmu.",
        },
      ],
      steps: {
        title: "Menentukan gaya untuk aplikasi tabungan pelajar",
        items: [
          "Tulis 3 kata rasa: ramah, jelas, aman.",
          "Kumpulkan 5 referensi. Di bawah tiap gambar tulis satu hal yang mau kamu ambil.",
          "Terjemahkan jadi keputusan: sudut agak membulat (ramah), angka besar (jelas), warna hijau tua (aman).",
          "Tunjukkan ke orang lain tanpa penjelasan. Kalau kata yang mereka sebut mirip dengan 3 katamu, gayanya pas.",
        ],
      },
      takeaways: [
        "Pilih gaya dari rasa yang dibutuhkan produk, bukan dari tren.",
        "Menyalin itu latihan. Untuk karya sendiri, ambil prinsipnya.",
        "Satu referensi jadi jiplakan, lima referensi jadi bahan racikan.",
      ],
      goodExample: "Aplikasi bank dengan warna tenang, angka saldo besar, dan tombol yang tegas. Tampilannya sederhana dan terasa bisa dipercaya.",
      badExample: "Aplikasi bank memakai panel kaca, warna neon, dan huruf bergaya game. Menarik dilihat, tapi saldo susah dibaca dan rasanya tidak aman.",
      commonMistakes: [
        "Memakai gaya karena sedang tren, tanpa melihat siapa penggunanya.",
        "Mencampur tiga gaya berbeda dalam satu layar.",
        "Mengorbankan keterbacaan demi efek kaca atau bayangan.",
        "Memajang hasil salinan di portfolio seolah karya sendiri.",
      ],
      designerMahal: "Designer pemula bertanya: gaya apa yang lagi tren? Designer mahal bertanya: orang harus merasa apa saat membuka ini, dan gaya mana yang paling cepat menyampaikannya?",
      miniDemo: {
        type: "typography",
        title: "Rasakan bedanya karakter huruf",
        description: "Ubah ukuran, ketebalan, dan jarak baris, lalu perhatikan bagaimana kesannya ikut berubah.",
      },
      practice: [
        "Salin satu layar aplikasi favoritmu semirip mungkin, lalu tulis 5 keputusan desain yang kamu temukan.",
        "Buat satu kartu yang sama dalam dua gaya: untuk bank dan untuk aplikasi main anak.",
        "Susun papan referensi 5 gambar, tiap gambar diberi catatan satu hal yang diambil.",
      ],
      checklist: [
        "Saya bisa menjelaskan kenapa gaya ini cocok untuk penggunanya.",
        "Semua teks tetap terbaca di atas efek visual.",
        "Referensi saya lebih dari satu.",
        "Saya tahu bagian mana yang saya ambil dari tiap referensi.",
      ],
      quiz: [
        {
          q: "Klien klinik minta tampilan “kekinian” dengan panel kaca buram di atas foto. Apa yang paling perlu kamu jaga?",
          options: [
            "Efek buramnya sekuat mungkin",
            "Semua sudut dibuat membulat",
            "Fotonya dibuat bergerak",
            "Teks tetap terbaca jelas di atas panelnya",
          ],
          answer: 3,
          explain: "Efek boleh saja, tapi informasi klinik harus terbaca siapa pun, termasuk orang tua. Keterbacaan menang.",
        },
        {
          q: "Mana cara memakai referensi yang sehat?",
          options: [
            "Menyalin satu desain lalu mengganti warnanya",
            "Menghindari referensi supaya tetap orisinal",
            "Mengambil satu prinsip dari beberapa sumber, lalu meraciknya",
            "Memakai desain yang paling banyak disukai",
          ],
          answer: 2,
          explain: "Mengganti warna saja tetap menjiplak. Sebaliknya, tanpa referensi kamu cuma mengulang yang sudah kamu tahu.",
        },
        {
          q: "Kamu menulis 3 kata rasa: serius, tenang, rapi. Pilihan mana yang paling bertabrakan?",
          options: [
            "Garis tebal, warna neon, dan huruf miring besar",
            "Warna netral dengan satu aksen biru tua",
            "Ruang kosong yang lega",
            "Huruf sederhana dengan sedikit ketebalan",
          ],
          answer: 0,
          explain: "Garis tebal dan neon bersuara keras. Itu berlawanan dengan tenang dan rapi.",
        },
      ],
    },
  ],
  checklist: [
    "Bisa menjelaskan kenapa sebuah UI terasa rapi atau berantakan.",
    "Sudah punya sistem tipografi dan spacing sendiri.",
    "Sudah membuat 10 komponen UI dasar lengkap dengan state.",
    "Sudah meredesain minimal 1 halaman buruk menjadi rapi.",
  ],
  project: {
    title: "Mini UI Kit Pribadi",
    brief: "Bangun satu mini UI kit berisi sistem tipografi, spacing, warna, dan komponen dasar yang bisa kamu pakai ulang di proyek berikutnya.",
    deliverables: [
      "Skala tipografi (H1-caption).",
      "Token spacing 4pt/8pt.",
      "Palet warna primary/secondary/accent/status.",
      "10 komponen UI dasar dengan seluruh state.",
    ],
  },
};
