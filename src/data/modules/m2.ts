import type { Module } from "@/lib/types";

export const m2: Module = {
  id: "m2",
  slug: "figma-profesional",
  title: "Figma Profesional",
  month: 2,
  level: "Pemula",
  tagline: "Bekerja di Figma tanpa menggeser satu per satu.",
  description: "Figma adalah alat kerja utamamu. Di sini kamu belajar cara kerja yang tidak bikin capek: Auto Layout, component, variant, style, variable, sampai file yang enak dibuka developer.",
  goal: "Kamu bisa bekerja di Figma dengan cepat dan rapi, tanpa menggeser satu per satu.",
  learningGoals: [
    "Menyusun file Figma yang rapi dengan naming convention jelas.",
    "Menguasai Auto Layout untuk layout responsif tanpa drama.",
    "Membuat komponen dengan variants dan state lengkap.",
    "Membangun prototype interaktif dan menyiapkan handoff lewat Dev Mode.",
  ],
  illustrationType: "figma",
  estimatedHours: 16,
  skills: ["figma", "designSystem"],
  lessons: [
    {
      id: "m2l1",
      title: "Auto Layout & Component: Berhenti Menggeser Manual",
      objective: "Membuat komponen fleksibel yang merapikan diri sendiri dengan Auto Layout.",
      estimatedMinutes: 30,
      hook: "Kamu ganti tulisan tombol dari “Beli” jadi “Tambah ke keranjang”. Tulisannya keluar dari kotak. Kamu lebarkan kotaknya, lalu geser ikonnya, lalu geser tombol di sebelahnya. Sekarang ulangi untuk 40 layar.",
      analogy: "Auto Layout itu seperti kereta api. Tambah satu gerbong di tengah, gerbong di belakangnya mundur sendiri. Tidak ada yang perlu didorong satu per satu.",
      sections: [
        {
          heading: "Auto Layout: aturan, bukan posisi",
          body: "Tanpa Auto Layout kamu menaruh benda. Dengan Auto Layout kamu menulis aturan: arahnya ke samping, jarak antar isi 8, ruang dalam 12 dan 20. Setelah itu isi boleh berubah semaunya, tata letaknya tetap patuh. Di Figma, pilih beberapa layer lalu tekan Shift + A.",
        },
        {
          heading: "Hug, Fill, dan Fixed",
          body: "Tiga kata ini menentukan bagaimana ukuran bereaksi.",
          list: [
            "Hug: kotak memeluk isinya. Cocok untuk tombol.",
            "Fill: kotak mengisi ruang yang tersisa. Cocok untuk kolom pencarian.",
            "Fixed: ukurannya tetap. Cocok untuk ikon dan foto profil.",
          ],
        },
        {
          heading: "Component dan instance",
          body: "Component adalah cetakan kue, instance adalah kuenya. Ubah cetakannya dari bulat jadi kotak, semua kue ikut kotak. Kalau kamu menyalin dan menempel tombol biasa, kamu punya 40 kue tanpa cetakan, dan harus mengubahnya satu per satu.",
        },
        {
          heading: "Variant: satu tombol, banyak keadaan",
          body: "Kumpulkan versi normal, ditekan, dan nonaktif dalam satu paket yang bisa diganti lewat pilihan di panel kanan. Yang penting penamaannya seragam, misalnya State = Default, Pressed, Disabled. Jangan membuat tiga component lepas dengan nama berbeda.",
        },
      ],
      steps: {
        title: "Membuat tombol yang tahan banting",
        items: [
          "Ketik teks “Simpan”, lalu tekan Shift + A. Teks itu sekarang punya bungkus.",
          "Atur ruang dalam: 20 kiri-kanan, 12 atas-bawah. Beri warna dan sudut.",
          "Jadikan component, lalu tambah variant untuk State dan Size.",
          "Uji dengan teks panjang, “Simpan perubahan profil”. Kalau tombolnya melebar sendiri, kamu berhasil.",
        ],
      },
      takeaways: [
        "Tulis aturan jaraknya sekali, biarkan Figma yang menggeser.",
        "Hug memeluk isi, Fill mengisi sisa ruang, Fixed tetap.",
        "Selalu uji component dengan teks yang panjang.",
      ],
      goodExample: "Tombol melebar sendiri mengikuti tulisannya. Ganti teks sepanjang apa pun, jarak di dalamnya tetap sama.",
      badExample: "Tombol digambar manual dengan ukuran tetap. Saat teks lebih panjang, teks keluar dari kotak dan harus diperbaiki manual satu per satu.",
      commonMistakes: [
        "Tidak memakai Auto Layout sehingga semua manual.",
        "Menduplikat komponen alih-alih membuat instance.",
        "Penamaan layer berantakan (Frame 123, Rectangle 5).",
        "Membuat variant terpisah-pisah tanpa properti yang konsisten.",
      ],
      designerMahal: "Designer mahal membangun sekali, pakai berkali-kali. Mereka menabung waktu lewat sistem, bukan menghabiskan waktu menggeser pixel berulang.",
      miniDemo: {
        type: "none",
        title: "Latihan di Figma",
        description: "Praktik langsung di Figma menggunakan Auto Layout dan variants.",
      },
      practice: [
        "Buat button dengan 4 state: default, hover, pressed, disabled.",
        "Buat input field dengan state: default, focused, error, success.",
        "Susun ulang sebuah card memakai Auto Layout penuh.",
      ],
      checklist: [
        "Komponen merapikan diri saat konten berubah.",
        "Semua state dibuat sebagai variants, bukan file terpisah.",
        "Penamaan layer dan komponen rapi dan deskriptif.",
        "Instance dipakai, bukan duplikat manual.",
      ],
      quiz: [
        {
          q: "Kolom pencarian harus melebar mengikuti lebar layar, sedangkan tombol di sebelahnya tetap seukuran teksnya. Setelan yang tepat?",
          options: [
            "Kolom Hug, tombol Fill",
            "Keduanya Fixed",
            "Kolom Fill, tombol Hug",
            "Keduanya Fill",
          ],
          answer: 2,
          explain: "Fill mengambil sisa ruang, Hug memeluk isi. Kalau keduanya Fill, tombolnya ikut melar.",
        },
        {
          q: "Kamu punya 40 tombol hasil salin-tempel dan warnanya harus berubah. Apa yang seharusnya dilakukan sejak awal?",
          options: [
            "Membuat satu component dan memakai instance-nya",
            "Memberi nama layer yang rapi",
            "Mengunci semua tombol",
            "Menyimpan warnanya di catatan",
          ],
          answer: 0,
          explain: "Ubah component utamanya sekali, semua instance ikut. Nama layer yang rapi membantu mencari, tapi tetap harus mengubah satu per satu.",
        },
        {
          q: "Apa ujian paling cepat untuk tombol buatanmu?",
          options: [
            "Memperbesar tampilan sampai 400%",
            "Mengganti warnanya",
            "Memutar tombolnya",
            "Mengisinya dengan teks yang jauh lebih panjang",
          ],
          answer: 3,
          explain: "Teks panjang langsung membuka kedok tombol yang ukurannya dipatok manual.",
        },
      ],
    },
    {
      id: "m2l2",
      title: "Styles, Variables & Token: Ganti Sekali, Berubah Semua",
      objective: "Mengelola warna, tipografi, dan spacing sebagai token yang konsisten dan mudah diubah.",
      estimatedMinutes: 26,
      hook: "Klien bilang, “Birunya digelapin sedikit, ya.” Permintaan 5 detik. Tapi biru itu ada di 63 tempat, dan tiga di antaranya ternyata biru yang agak beda.",
      analogy: "Token itu seperti nama di kontak ponsel. Kamu menelepon “Ibu”, bukan menghafal nomornya. Kalau nomor Ibu ganti, kamu ubah satu kontak dan semuanya tetap jalan.",
      sections: [
        {
          heading: "Token adalah nama untuk keputusan",
          body: "Alih-alih menulis #1F6F54 di semua tempat, kamu beri nama: warna/aksi/utama. Desainmu lalu menyebut namanya, bukan angkanya. Saat angkanya berubah, semua yang menyebut nama itu ikut berubah.",
        },
        {
          heading: "Style atau Variable?",
          body: "Di Figma, Style menyimpan paket yang gabungan, misalnya gaya teks (font, ukuran, jarak baris) atau bayangan. Variable menyimpan satu nilai: warna, angka, teks, atau benar-salah. Variable punya mode, jadi satu nama bisa bernilai putih di mode terang dan hitam di mode gelap.",
        },
        {
          heading: "Namai dari perannya, bukan rupanya",
          body: "Nama “biru-tua” akan bohong begitu warnanya diganti hijau. Nama yang menyebut tugas akan terus benar.",
          list: [
            "warna/teks/utama dan warna/teks/redup",
            "warna/latar/kartu",
            "jarak/8, jarak/16, jarak/24",
            "sudut/kecil, sudut/besar",
          ],
        },
        {
          heading: "Rapikan file supaya orang lain bisa masuk",
          body: "Pisahkan halaman: Sampul, Fondasi, Component, Alur, dan Coret-coret. Developer yang membuka file-mu harus tahu layar mana yang final tanpa bertanya. Dev Mode di Figma menampilkan ukuran dan nama token, tapi ketersediaannya tergantung paket langganan.",
        },
      ],
      steps: {
        title: "Mengubah satu layar jadi memakai token",
        items: [
          "Kumpulkan semua warna di layar itu. Biasanya ketemu 12, padahal yang niat dipakai cuma 6.",
          "Gabungkan yang kembar. Abu-abu #777 dan #7A7A7A pilih satu.",
          "Beri nama menurut perannya, lalu simpan sebagai variable.",
          "Ganti nilai warna utama untuk mengetes. Kalau ada yang tidak ikut berubah, di situ masih ada nilai mentah.",
        ],
      },
      takeaways: [
        "Token adalah nama yang mewakili keputusan.",
        "Beri nama menurut perannya, bukan warnanya.",
        "Uji dengan mengganti satu nilai, lalu cari yang tidak ikut berubah.",
      ],
      goodExample: "Seluruh warna memakai token. Mengubah brand dari biru ke ungu cukup mengganti color/brand/500 dan semua komponen ikut berubah konsisten.",
      badExample: "Warna hex ditulis manual di setiap komponen. Saat brand berubah, designer harus mengganti puluhan tempat dan beberapa terlewat.",
      commonMistakes: [
        "Tidak memakai token, menempel hex di mana-mana.",
        "Penamaan token tidak konsisten.",
        "Mencampur foundations dan komponen di satu halaman berantakan.",
        "Tidak memanfaatkan Dev Mode untuk handoff.",
      ],
      designerMahal: "Designer mahal mendesain sistem yang bisa berubah skala, bukan sekadar satu layar cantik. Token adalah cara mereka memastikan perubahan kecil tidak meledak jadi pekerjaan besar.",
      miniDemo: {
        type: "none",
        title: "Latihan token",
        description: "Bangun set token warna, spacing, dan radius di Figma Variables.",
      },
      practice: [
        "Buat mini design system: color, typography, spacing token.",
        "Konversi satu desain lama agar memakai token sepenuhnya.",
        "Buat prototype onboarding 5 screen dengan komponen ber-token.",
      ],
      checklist: [
        "Semua warna dan spacing memakai token.",
        "Naming convention token konsisten.",
        "File terbagi rapi: foundations, components, flows.",
        "Handoff siap lewat Dev Mode.",
      ],
      quiz: [
        {
          q: "Nama token mana yang tetap masuk akal kalau brand berubah dari biru ke hijau?",
          options: ["biru-500", "warna/aksi/utama", "biru-tombol", "warna-bagus-1"],
          answer: 1,
          explain: "Nama yang menyebut peran tidak peduli apa nilainya hari ini.",
        },
        {
          q: "Kamu butuh satu warna latar yang putih di mode terang dan hitam di mode gelap. Fitur Figma yang pas?",
          options: [
            "Dua file terpisah",
            "Style teks",
            "Component dengan dua instance",
            "Variable dengan dua mode",
          ],
          answer: 3,
          explain: "Variable bisa punya nilai berbeda di tiap mode dengan nama yang sama.",
        },
        {
          q: "Setelah warna utama diganti, satu tombol tetap biru lama. Artinya?",
          options: [
            "Figma-nya rusak",
            "Tombol itu masih memakai nilai mentah, bukan token",
            "Tombol itu memakai Auto Layout",
            "Warna barunya kurang kontras",
          ],
          answer: 1,
          explain: "Yang tidak ikut berubah berarti tidak tersambung ke token.",
        },
      ],
    },
  ],
  checklist: [
    "Nyaman memakai Auto Layout untuk semua komponen.",
    "Punya komponen dengan variants lengkap.",
    "Menggunakan token untuk warna, tipografi, dan spacing.",
    "Bisa menyiapkan file untuk handoff developer.",
  ],
  project: {
    title: "Starter Design System di Figma",
    brief: "Bangun file Figma terstruktur berisi foundations (token), komponen inti dengan variants, dan satu prototype onboarding 5 layar.",
    deliverables: [
      "Halaman Foundations berisi token.",
      "Button & Input dengan seluruh state sebagai variants.",
      "Prototype onboarding 5 layar yang bisa diklik.",
      "File rapi siap Dev Mode.",
    ],
  },
};
