import type { ReactNode } from "react";

/* Potongan kecil untuk menggambar mini-UI. Semua dekoratif: maknanya
   dijelaskan di keterangan figur. */
const Panel = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`w-full max-w-[340px] rounded-xl border bg-surface p-5 text-[14px] leading-normal ${className}`}>{children}</div>
);
const Phone = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`relative flex h-[320px] w-[184px] flex-col overflow-hidden rounded-[26px] border-[3px] border-ink bg-surface p-3 text-[11px] leading-snug ${className}`}>
    {children}
  </div>
);
const Bar = ({ w = "100%", className = "" }: { w?: string; className?: string }) => (
  <span className={`block h-2 rounded-full bg-track ${className}`} style={{ width: w }} />
);
const Btn = ({ children, className = "bg-accent text-coal" }: { children: ReactNode; className?: string }) => (
  <span className={`flex items-center justify-center rounded-lg px-4 py-2.5 text-center text-[13px] font-semibold ${className}`}>{children}</span>
);
const Field = ({ children, className = "" }: { children?: ReactNode; className?: string }) => (
  <span className={`flex h-9 items-center rounded-lg border px-3 ${className}`} style={{ borderColor: "rgb(var(--muted))" }}>{children}</span>
);
const Pin = ({ n, className = "" }: { n: number; className?: string }) => (
  <span className={`absolute grid h-6 w-6 place-items-center rounded-full bg-accent text-[12px] font-bold text-coal ${className}`}>{n}</span>
);
const Gap = ({ h, bad }: { h: number; bad?: boolean }) => (
  <span className="flex items-center" style={{ height: h }}>
    <span
      className={`flex h-full w-full items-center justify-end pr-1 text-[10px] font-semibold ${bad ? "text-bad" : "text-ok"}`}
      style={{ background: bad ? "rgba(224,60,70,.16)" : "rgba(30,170,105,.18)" }}
    >
      {h}
    </span>
  </span>
);
const Node = ({ children, tone = "" }: { children: ReactNode; tone?: string }) => (
  <span className={`flex min-h-[38px] min-w-[92px] items-center justify-center rounded-lg border-2 border-ink bg-surface px-3 text-center text-[12px] font-semibold ${tone}`}>
    {children}
  </span>
);
const Arrow = ({ down }: { down?: boolean }) => (
  <span className="text-[18px] leading-none">{down ? "↓" : "→"}</span>
);
const Sticky = ({ c, children, r = 0 }: { c: string; children: ReactNode; r?: number }) => (
  <span className="grid h-[62px] w-[74px] place-items-center p-1.5 text-center text-[10.5px] font-medium leading-tight text-coal" style={{ background: c, transform: `rotate(${r}deg)` }}>
    {children}
  </span>
);
const Slide = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`flex aspect-[16/10] w-full max-w-[380px] flex-col rounded-lg border bg-surface p-6 ${className}`}>{children}</div>
);
const Bubble = ({ me, children }: { me?: boolean; children: ReactNode }) => (
  <span className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-snug ${me ? "self-end bg-ink text-canvas" : "self-start border bg-surface"}`}>
    {children}
  </span>
);
const Col = ({ children, gap = 10, className = "" }: { children: ReactNode; gap?: number; className?: string }) => (
  <div className={`flex w-full flex-col ${className}`} style={{ gap }}>{children}</div>
);

const Y = "#FFD04A", G = "#74DDA8", B = "#86C5FF", P = "#FF9FC4";

export const FIGURES: Record<string, { bad: ReactNode; good: ReactNode }> = {
  m1l1: {
    bad: (
      <Panel className="text-center text-[16px] font-bold">
        <p>Paket Usaha</p><p>Rp149.000 per bulan</p><p>10 anggota tim</p><p>Laporan otomatis</p><p>Bantuan lewat chat</p>
        <p className="mt-2 underline">Pilih paket ini</p>
      </Panel>
    ),
    good: (
      <Panel className="p-7">
        <p className="text-[14px] font-medium text-muted">Paket Usaha</p>
        <p className="mt-1 text-[38px] font-bold leading-tight tracking-tight">Rp149.000</p>
        <p className="text-[13px] text-muted">per bulan</p>
        <ul className="my-5 space-y-2 text-[15px]"><li>10 anggota tim</li><li>Laporan otomatis</li><li>Bantuan lewat chat</li></ul>
        <Btn>Pilih paket ini</Btn>
      </Panel>
    ),
  },
  m1l2: {
    bad: (
      <Panel className="!p-0">
        <div className="pb-[11px] pl-[7px] pr-[23px] pt-[19px]">
          <span className="block h-20 rounded" style={{ background: G }} />
          <Gap h={13} bad /><p className="font-semibold">Sepatu Lari Ringan</p>
          <Gap h={17} bad /><p>Rp420.000</p>
          <Gap h={9} bad /><Btn>Masukkan keranjang</Btn>
        </div>
      </Panel>
    ),
    good: (
      <Panel className="!p-6">
        <span className="block h-20 rounded" style={{ background: G }} />
        <Gap h={16} /><p className="font-semibold">Sepatu Lari Ringan</p>
        <Gap h={8} /><p>Rp420.000</p>
        <Gap h={24} /><Btn>Masukkan keranjang</Btn>
      </Panel>
    ),
  },
  m1l3: {
    bad: (
      <Panel className="!max-w-[380px]">
        <p className="font-bold" style={{ color: "#9333ea" }}>Penjualan hari ini</p>
        <div className="my-3 grid grid-cols-3 gap-2 text-center text-[12px] font-semibold text-white">
          {["#dc2626", "#0d9488", "#ea580c"].map((c, i) => <span key={c} className="rounded-lg py-4" style={{ background: c }}>{["128", "34", "7"][i]}</span>)}
        </div>
        <div className="flex gap-2">
          <Btn className="flex-1 bg-[#dc2626] text-white">Laporan</Btn>
          <Btn className="flex-1 bg-[#16a34a] text-white">Ekspor</Btn>
          <Btn className="flex-1 bg-[#9333ea] text-white">Atur</Btn>
        </div>
      </Panel>
    ),
    good: (
      <Panel className="!max-w-[380px]">
        <p className="font-bold">Penjualan hari ini</p>
        <div className="my-3 grid grid-cols-3 gap-2">
          {[["128", "Terjual"], ["34", "Diproses"], ["7", "Batal"]].map(([n, l]) => (
            <span key={l} className="rounded-lg border p-3"><b className="block text-[20px]">{n}</b><span className="text-[12px] text-muted">{l}</span></span>
          ))}
        </div>
        <div className="flex gap-2">
          <Btn className="flex-[2] bg-[#1d4ed8] text-white">Buat laporan</Btn>
          <Btn className="flex-1 border">Ekspor</Btn>
        </div>
      </Panel>
    ),
  },
  m1l4: {
    bad: (
      <Phone className="!border-[#FF2BD6] !p-0">
        <div className="flex h-full flex-col p-3 text-white" style={{ background: "linear-gradient(150deg,#2b0a5e,#ff2bd6 55%,#00e5ff)" }}>
          <p className="text-[16px] font-bold italic">SALDO!!</p>
          <span className="mt-3 rounded-2xl border border-white/50 bg-white/20 p-3 text-[15px] italic text-white/70">Rp2.450.000</span>
          <span className="mt-3 rounded-full bg-[#E6FF00] py-2 text-center text-[13px] font-bold italic text-[#ff2bd6]">KIRIM ⚡</span>
          <span className="mt-auto text-white/60">Tabungan • Aktif</span>
        </div>
      </Phone>
    ),
    good: (
      <Phone>
        <p className="mt-2 text-muted">Saldo tabungan</p>
        <p className="text-[21px] font-bold tracking-tight">Rp2.450.000</p>
        <span className="mt-3 rounded-lg bg-[#17513F] py-2.5 text-center text-[12px] font-semibold text-white">Kirim uang</span>
        <p className="mb-2 mt-4 font-semibold">Terakhir</p>
        {[["Listrik", "-120.000"], ["Gaji", "+3.100.000"], ["Pulsa", "-50.000"]].map(([a, b]) => (
          <p key={a} className="flex justify-between border-t py-2"><span>{a}</span><span>{b}</span></p>
        ))}
      </Phone>
    ),
  },
  m2l1: {
    bad: (
      <Col gap={22} className="max-w-[300px]">
        <span className="w-[96px] whitespace-nowrap rounded-lg bg-accent px-4 py-3 text-[14px] font-semibold text-coal">Beli</span>
        <span className="w-[96px] whitespace-nowrap rounded-lg bg-accent px-4 py-3 text-[14px] font-semibold text-coal"><span className="dark:text-ink">Tambah ke keranjang</span></span>
        <span className="w-[96px] whitespace-nowrap rounded-lg bg-accent px-4 py-3 text-[14px] font-semibold text-coal"><span className="dark:text-ink">Simpan perubahan profil</span></span>
      </Col>
    ),
    good: (
      <Col gap={22} className="max-w-[300px] items-start">
        {["Beli", "Tambah ke keranjang", "Simpan perubahan profil"].map((t) => (
          <span key={t} className="sel sel-on whitespace-nowrap rounded-lg bg-accent px-4 py-3 text-[14px] font-semibold text-coal">{t}</span>
        ))}
      </Col>
    ),
  },
  m2l2: {
    bad: (
      <Panel>
        {[["Tombol", "#1F6F54"], ["Tautan", "#217157"], ["Ikon", "#1E6B50"], ["Label", "#2A7A5F"]].map(([a, c]) => (
          <p key={a} className="flex items-center gap-3 border-b py-2.5 last:border-0"><span className="h-6 w-6 rounded" style={{ background: c }} />{a}<code className="ml-auto text-bad">{c}</code></p>
        ))}
      </Panel>
    ),
    good: (
      <Panel>
        {["Tombol", "Tautan", "Ikon", "Label"].map((a) => (
          <p key={a} className="flex items-center gap-3 border-b py-2.5 last:border-0"><span className="h-6 w-6 rounded bg-[#1F6F54]" />{a}<code className="ml-auto text-ok">aksi/utama</code></p>
        ))}
      </Panel>
    ),
  },
  m3l1: {
    bad: (
      <Col gap={8} className="items-center"><Node>Keranjang</Node><Arrow down /><Node>Bayar</Node><Arrow down /><Node tone="!bg-ink text-canvas">Berhasil</Node></Col>
    ),
    good: (
      <Col gap={8} className="items-center">
        <Node>Keranjang</Node><Arrow down /><Node>Bayar</Node>
        <div className="flex items-start gap-8 sm:gap-14">
          <Col gap={8} className="!w-auto items-center"><Arrow down /><Node tone="!bg-ink text-canvas">Berhasil</Node></Col>
          <Col gap={8} className="!w-auto items-center"><Arrow down /><Node tone="!border-bad text-bad">Kartu ditolak</Node><Arrow down /><Node>Coba cara lain ↺</Node></Col>
        </div>
      </Col>
    ),
  },
  m3l2: {
    bad: <Phone><p className="font-semibold">Tugas</p><p className="m-auto text-muted">No data</p></Phone>,
    good: (
      <Phone>
        <p className="font-semibold">Tugas</p>
        <div className="m-auto flex flex-col items-center gap-2 text-center">
          <span className="grid h-14 w-14 place-items-center rounded-xl text-[24px] text-coal" style={{ background: Y }}>✓</span>
          <b className="text-[14px]">Belum ada tugas</b>
          <span className="text-muted">Tambahkan satu untuk mulai mengatur harimu.</span>
          <Btn className="mt-1 bg-accent text-coal">Tambah tugas</Btn>
        </div>
      </Phone>
    ),
  },
  m3l3: {
    bad: <div className="grid h-[200px] w-[260px] place-items-center p-6 text-center text-[18px] font-bold text-coal" style={{ background: Y }}>Aplikasi masak pakai AI!!!</div>,
    good: (
      <div className="grid grid-cols-4 gap-2.5">
        {["Satu panci", "Bahan sisa", "Resep 3 langkah", "Patungan", "Timer suara", "Tukar lauk", "Menu tanggal tua", "Video 30 dtk", "Belanja harian", "Stok kulkas", "Resep ibu", "Masak bareng"].map((t, n) => (
          <span key={t} className="relative">
            <Sticky c={[Y, G, B, P][n % 4]} r={((n * 7) % 5) - 2}>{t}</Sticky>
            {(n === 1 || n === 6) && <span className="absolute -right-1 -top-1 flex gap-0.5">{[0, 1, 2].slice(n === 1 ? 0 : 1).map((k) => <i key={k} className="h-3 w-3 rounded-full border border-coal bg-accent" />)}</span>}
          </span>
        ))}
      </div>
    ),
  },
  m3l4: {
    bad: <Phone><p className="mb-3 text-[14px] font-bold">Menu</p>{["Layanan Terpadu", "Modul Rekam", "Portal Finansial", "Manajemen Unit", "Lainnya"].map((t) => <p key={t} className="border-t py-3 text-[12px]">{t}</p>)}</Phone>,
    good: <Phone><p className="mb-3 text-[14px] font-bold">Menu</p>{[["Janji Temu", "Besok, 09.00"], ["Hasil Lab", "2 baru"], ["Tagihan", "Lunas"], ["Resep", ""], ["Bantuan", ""]].map(([t, s]) => <p key={t} className="flex justify-between border-t py-3 text-[12px]"><b>{t}</b><span className="text-muted">{s}</span></p>)}</Phone>,
  },
  m4l1: {
    bad: <Col className="max-w-[330px]"><Bubble me>Fitur ini bagus, kan?</Bubble><Bubble>Iya, bagus kok.</Bubble><Bubble me>Bakal dipakai tiap hari, ya?</Bubble><Bubble>Hmm, iya deh.</Bubble></Col>,
    good: <Col className="max-w-[330px]"><Bubble me>Kapan terakhir kamu telat bayar tagihan?</Bubble><Bubble>Minggu lalu. Listrik. Aku kira sudah dibayar adikku.</Bubble><Bubble me>Terus, tahunya dari mana?</Bubble><Bubble>Pas mati lampu. Padahal lagi rapat.</Bubble></Col>,
  },
  m4l2: {
    bad: (
      <div className="relative h-[290px] w-full max-w-[380px]">
        {["Bingung titik jemput", "Ongkir kaget", "Telepon admin", "Kode kursi?", "Lupa jadwal", "Takut ditipu", "Struk hilang", "Kode halte aneh", "Bayar 2x?"].map((t, n) => (
          <span key={t} className="absolute" style={{ left: `${(n * 37) % 76}%`, top: `${(n * 53) % 74}%` }}><Sticky c={[Y, G, B, P][n % 4]} r={((n * 11) % 17) - 8}>{t}</Sticky></span>
        ))}
      </div>
    ),
    good: (
      <div className="grid w-full max-w-[400px] grid-cols-3 gap-3 text-[12px] font-semibold">
        {([["Lokasi", Y, ["Bingung titik jemput", "Kode halte aneh", "Telepon admin"]], ["Uang", G, ["Ongkir kaget", "Bayar 2x?"]], ["Ingatan", B, ["Lupa jadwal", "Struk hilang"]]] as [string, string, string[]][]).map(([h, c, xs]) => (
          <div key={h} className="flex flex-col items-center gap-2 rounded-xl border-2 border-dashed p-2 pb-3" style={{ borderColor: "rgb(var(--muted))" }}><p>{h}</p>{xs.map((x) => <Sticky key={x} c={c}>{x}</Sticky>)}</div>
        ))}
      </div>
    ),
  },
  m4l3: {
    bad: (
      <div className="flex w-full max-w-[400px] flex-col items-center gap-3 sm:flex-row"><Phone className="!h-[260px]"><b>Pembayaran</b><Col gap={8} className="mt-3"><Bar /><Bar w="70%" /><Field /><Field /><Btn>Bayar</Btn></Col></Phone><p className="max-w-[160px] text-[15px] italic text-muted">“Kurang modern, kurang enak dilihat.”</p></div>
    ),
    good: (
      <div className="flex w-full max-w-[430px] flex-col items-center gap-4 sm:flex-row">
        <Phone className="!h-[260px] shrink-0"><b>Pembayaran</b><Col gap={8} className="mt-3"><Bar /><Bar w="70%" /><Field /><Field /><Btn>Bayar</Btn></Col><Pin n={1} className="right-2 top-10" /><Pin n={2} className="right-2 top-[92px]" /></Phone>
        <ol className="space-y-3 text-[13px] leading-snug"><li><b>1. Berat.</b> Ongkir baru muncul di sini. Tampilkan di keranjang.</li><li><b>2. Sedang.</b> Kolom tanpa label. Tulis namanya di atas kotak.</li></ol>
      </div>
    ),
  },
  m5l1: {
    bad: (
      <Phone><div className="flex items-center justify-between text-[17px]"><span className="rounded-md bg-accent px-1.5 text-coal">＋</span><span>⌕ ♡ ⚙</span></div><Col gap={12} className="mt-5"><Bar /><Bar w="80%" /><Bar w="60%" /><Bar w="90%" /></Col>
        <span className="absolute -bottom-10 -right-10 h-52 w-52 rounded-full border-2 border-dashed border-ok bg-ok/10" /><span className="absolute bottom-6 right-5 text-[11px] font-semibold text-ok">jangkauan jempol</span></Phone>
    ),
    good: (
      <Phone className="!p-0"><div className="p-3"><b className="text-[14px]">Belanja</b><Col gap={12} className="mt-4"><Bar /><Bar w="80%" /><Bar w="60%" /></Col></div>
        <span className="absolute -bottom-10 -right-10 h-52 w-52 rounded-full border-2 border-dashed border-ok bg-ok/10" />
        <span className="absolute bottom-[64px] right-4 grid h-12 w-12 place-items-center rounded-2xl bg-accent text-[22px] text-coal">＋</span>
        <div className="relative mt-auto grid grid-cols-3 border-t bg-surface py-2 text-center text-[10px] font-semibold">{[["⌂", "Daftar"], ["♡", "Favorit"], ["☺", "Profil"]].map(([a, b]) => <span key={b}><i className="block text-[17px] not-italic leading-tight">{a}</i>{b}</span>)}</div></Phone>
    ),
  },
  m5l2: {
    bad: <Phone><b className="text-[13px]">Daftar</b><div className="mt-2 grid gap-[5px]">{["Nama depan", "Nama belakang", "Email", "Ulangi email", "Kata sandi", "Ulangi sandi", "Tanggal lahir", "Kode referral", "Alamat", "Kode pos"].map((t) => <span key={t} className="rounded border px-1.5 py-[3px] text-[9.5px] text-muted">{t}</span>)}</div></Phone>,
    good: <Phone><b className="text-[15px]">Daftar</b><Col gap={5} className="mt-4"><b>Nama</b><Field>Sari</Field><b className="mt-1.5">Nomor HP</b><Field>0812</Field><b className="mt-1.5">Kata sandi</b><Field className="justify-between">••••••<span className="text-accent-text">Lihat</span></Field><Btn className="mt-3 bg-accent text-coal">Buat akun</Btn></Col></Phone>,
  },
  m5l3: {
    bad: <Phone><b>Kos di Dago</b><Col gap={8} className="mt-2 opacity-25"><span className="h-16 rounded-lg bg-ink" /><span className="h-16 rounded-lg bg-ink" /><span className="h-16 rounded-lg bg-ink" /></Col><div className="absolute inset-x-5 top-[88px] rounded-lg border-2 border-ink bg-surface p-2 text-[9px]"><b>Filter</b><p>AC, WiFi, KM dalam, Parkir, Dapur, Laundry</p><p className="mt-1 text-right">Batal OK</p></div></Phone>,
    good: <Phone className="!pb-0"><b>Kos di Dago</b><Col gap={8} className="mt-2 opacity-40"><span className="h-16 rounded-lg" style={{ background: G }} /><span className="h-16 rounded-lg" style={{ background: B }} /></Col><div className="absolute inset-x-0 bottom-0 rounded-t-2xl border-t-2 border-ink bg-surface p-3"><span className="mx-auto mb-2 block h-1 w-9 rounded bg-ink/40" /><p className="flex justify-between text-[13px]"><b>Filter</b><span>✕</span></p><div className="my-3 flex flex-wrap gap-1.5">{["AC", "WiFi", "KM dalam", "Parkir"].map((t, n) => <span key={t} className={`rounded-md border px-2 py-1 ${n < 2 ? "bg-ink text-canvas" : ""}`}>{t}</span>)}</div><Btn>Lihat 24 kos</Btn></div></Phone>,
  },
  m6l1: {
    bad: <Phone className="!p-1.5"><div className="origin-top-left text-[5px]"><div className="flex gap-1"><Col gap={3} className="!w-6"><Bar /><Bar /><Bar /></Col><div className="grid flex-1 grid-cols-4 gap-0.5">{[1, 2, 3, 4].map((n) => <span key={n} className="rounded-sm border p-0.5">Total<br />1.204</span>)}</div></div><div className="mt-1 rounded-sm border">{Array.from({ length: 9 }, (_, n) => <p key={n} className="border-b px-0.5">INV-00{n} Sari Wulandari 12/03 Lunas Rp120.000 ⋯</p>)}</div></div></Phone>,
    good: <Phone><b className="text-[14px]">Hari ini</b><div className="mt-2 grid grid-cols-2 gap-2">{[["Rp1,2 jt", "Terjual"], ["7", "Belum dikirim"]].map(([a, b]) => <span key={b} className="rounded-lg border p-2"><b className="block text-[14px]">{a}</b><span className="text-muted">{b}</span></span>)}</div><b className="mb-1 mt-3">Transaksi</b>{[["Sari W.", "120.000", "Lunas"], ["Bayu P.", "85.000", "Menunggu"], ["Rani K.", "210.000", "Lunas"]].map(([a, b, c]) => <span key={a} className="mb-1.5 rounded-lg border p-2"><span className="flex justify-between font-semibold"><span>{a}</span><span>{b}</span></span><span className="text-muted">{c}</span></span>)}</Phone>,
  },
  m6l2: {
    bad: <Panel className="!max-w-[420px] !p-3 text-[12px]">{[["Sari", "120000"], ["Bayu", "85500"], ["Rani", "1210000"], ["Dimas", "9000"]].map(([a, b]) => <p key={a} className="flex items-center gap-2 py-1"><span className="w-12">{a}</span><span className="w-16">{b}</span><span className="flex gap-1 text-[10px]">{["Lihat", "Edit", "Cetak", "Kirim"].map((x, n) => <i key={x} className="rounded px-1.5 py-0.5 not-italic text-white" style={{ background: ["#2563eb", "#b45309", "#15803d", "#7e22ce"][n] }}>{x}</i>)}</span></p>)}</Panel>,
    good: <Panel className="!max-w-[420px] text-[13px]"><p className="mb-3 flex gap-2"><span className="rounded-md bg-ink px-2 py-1 text-[11px] text-canvas">Lunas ✕</span><span className="rounded-md bg-ink px-2 py-1 text-[11px] text-canvas">30 hari ✕</span></p><p className="grid grid-cols-[1fr_1fr_24px] border-b pb-2 text-[12px] font-semibold text-muted"><span>Pembeli</span><span className="text-right">Jumlah</span><span /></p>{[["Sari", "120.000"], ["Bayu", "85.500"], ["Rani", "1.210.000"], ["Dimas", "9.000"]].map(([a, b]) => <p key={a} className="grid grid-cols-[1fr_1fr_24px] border-b py-2.5 last:border-0"><span>{a}</span><span className="text-right font-semibold tabular-nums">{b}</span><span className="text-right">⋯</span></p>)}</Panel>,
  },
  m6l3: {
    bad: <Panel className="!max-w-[420px] text-center"><p className="text-[22px] font-bold leading-tight">Solusi Inovatif untuk Langkah Masa Depan</p><p className="my-3 text-[12px] text-muted">Kami berkomitmen menghadirkan sinergi terbaik.</p><div className="grid grid-cols-2 gap-2">{["Beli", "Unduh", "Ikuti", "Hubungi"].map((t) => <Btn key={t}>{t}</Btn>)}</div></Panel>,
    good: <Panel className="!max-w-[420px]"><div className="flex items-center gap-4"><div className="flex-1"><p className="text-[22px] font-bold leading-tight">Sepatu putihmu bersih lagi dalam 2 hari</p><p className="my-3 text-[13px] text-muted">Dijemput dan diantar. Mulai Rp35.000.</p></div><svg viewBox="0 0 110 80" className="w-24 shrink-0"><path d="M6 52V24q14 8 24 0l8-6 30 26 28 8q8 3 8 12H6Z" fill="#fff" stroke="#15161A" strokeWidth="4" strokeLinejoin="round" /><path d="M4 64h102v8H4z" fill="#15161A" /><path d="m44 26-8 8m16-1-8 8m16-1-8 8" stroke="#15161A" strokeWidth="3" /></svg></div><Btn>Jadwalkan jemput</Btn></Panel>,
  },
  m7l1: {
    bad: <div className="flex max-w-[380px] flex-wrap items-center justify-center gap-4 text-[13px] font-semibold text-white">{[["Simpan", "#2563eb", 4, 8], ["Simpan", "#1d4ed8", 14, 12], ["SIMPAN", "#3b82f6", 0, 6], ["Simpan ›", "#1e6fe0", 99, 10], ["simpan", "#2749c9", 8, 15], ["Save", "#3056d3", 6, 9]].map(([t, c, r, p], n) => <span key={n} style={{ background: c as string, borderRadius: r as number, padding: `${p}px ${(p as number) * 2}px` }}>{t}</span>)}</div>,
    good: <Panel className="!max-w-[420px]"><div className="grid grid-cols-[64px_1fr_1fr_1fr] items-center gap-2 text-[11px]"><span /><span className="text-center text-muted">Normal</span><span className="text-center text-muted">Ditekan</span><span className="text-center text-muted">Nonaktif</span>{[["Utama", "bg-[#1d4ed8] text-white", "bg-[#163a9e] text-white"], ["Kedua", "border border-ink", "border border-ink bg-track"], ["Bahaya", "bg-[#b91c1c] text-white", "bg-[#8a1414] text-white"]].map(([l, a, b]) => [<b key={l}>{l}</b>, ...[a, b, "bg-track text-muted"].map((c, n) => <span key={l + n} className={`rounded-lg py-2 text-center text-[12px] font-semibold ${c}`}>Simpan</span>)])}</div></Panel>,
  },
  m7l2: {
    bad: <Panel><p className="text-[12px] text-muted">button_final_v3_new</p><div className="my-6 flex justify-center"><Btn>Button</Btn></div><p className="text-center text-muted">?</p></Panel>,
    good: <Panel className="!max-w-[400px]"><b className="text-[17px]">Tombol</b><p className="mb-4 text-[13px] text-muted">Menjalankan aksi. Untuk pindah halaman, pakai tautan.</p><div className="grid grid-cols-2 gap-2 text-[12px]"><div className="rounded-lg border-2 border-ok p-2"><span className="mb-3 flex gap-1.5"><Btn className="bg-accent flex-1 !px-1 text-coal">Kirim</Btn><Btn className="border flex-1 !px-1">Batal</Btn></span><b className="text-ok">✓ Satu utama</b></div><div className="rounded-lg border-2 border-bad p-2"><span className="mb-3 flex gap-1.5"><Btn className="bg-accent flex-1 !px-1 text-coal">Kirim</Btn><Btn className="bg-accent flex-1 !px-1 text-coal">Batal</Btn></span><b className="text-bad">✕ Dua utama</b></div></div></Panel>,
  },
  m7l3: {
    bad: <div className="w-full max-w-[340px] rounded-xl bg-black p-6 text-white"><div className="bg-black p-4"><b className="text-[18px]">Mira Anjani</b><p className="mb-4 text-[14px]">Desainer produk, Bandung</p><span className="block rounded-lg bg-[#00ffd0] py-2.5 text-center text-[14px] font-semibold text-black">Ikuti</span></div></div>,
    good: <div className="w-full max-w-[340px] rounded-xl bg-[#131418] p-6 text-[#F2F3F5]"><div className="rounded-xl border border-white/10 bg-[#24272F] p-5"><b className="text-[18px]">Mira Anjani</b><p className="mb-4 text-[14px] text-[#A8ADB9]">Desainer produk, Bandung</p><span className="block rounded-lg bg-[#5CC7A0] py-2.5 text-center text-[14px] font-semibold text-[#131418]">Ikuti</span></div></div>,
  },
  m8l1: {
    bad: <div className="w-full max-w-[340px] space-y-3 rounded-xl bg-white p-6 text-[14px]"><p className="text-[#c4c8d0]">Pilih cara pengiriman</p>{["Hari ini", "Besok", "Ambil sendiri"].map((t) => <p key={t} className="rounded-lg border border-[#eceef1] p-3 text-[#b3b8c2]">{t}</p>)}</div>,
    good: <div className="w-full max-w-[340px] space-y-3 rounded-xl bg-white p-6 text-[14px] text-[#15161A]"><p className="font-semibold">Pilih cara pengiriman</p>{["Hari ini", "Besok", "Ambil sendiri"].map((t, n) => <p key={t} className="flex justify-between rounded-lg border border-[#71757f] p-3" style={n === 1 ? { outline: "3px solid #1d4ed8", outlineOffset: 3 } : undefined}>{t}{n === 1 && <span className="rounded bg-[#15161A] px-1.5 text-[12px] text-white">Tab</span>}</p>)}</div>,
  },
  m8l2: {
    bad: <Panel><Col gap={14}><Field className="!border-bad text-muted">Email</Field><Field className="text-muted">Password</Field><Btn>Submit</Btn></Col></Panel>,
    good: <Panel><Col gap={6}><b>Email</b><Field className="!border-bad">sari.gmail.com</Field><p className="mb-2 text-[13px] text-bad">⚠ Email perlu tanda @, contohnya nama@email.com</p><b>Kata sandi</b><Field className="mb-3 justify-between">••••••••<span className="text-[12px] font-semibold text-accent-text">Tampilkan</span></Field><Btn>Masuk</Btn></Col></Panel>,
  },
  m9l1: {
    bad: <div className="grid w-full max-w-[380px] grid-cols-4 gap-2">{["Beranda", "Daftar", "Verifikasi", "Pakai"].map((t) => <span key={t} className="flex h-36 flex-col items-center justify-between rounded-lg border-2 border-dashed border-bad bg-surface p-2 text-center text-[11px]"><b>{t}</b><span className="text-[22px]">?</span><span className="text-bad">desain ulang</span></span>)}</div>,
    good: <Panel className="!max-w-[420px]"><Col gap={9}>{([["Buka", 1000, ""], ["Daftar", 720, ""], ["Verifikasi", 288, "bocor 60%"], ["Pakai", 250, ""]] as [string, number, string][]).map(([l, n, x]) => <span key={l} className="grid grid-cols-[72px_1fr_42px] items-center gap-2 text-[12px]"><span>{l}</span><span className="relative h-8"><i className={`block h-full rounded ${x ? "bg-accent" : "bg-ink"}`} style={{ width: `${n / 10}%` }} />{x && <b className="absolute left-[34%] top-1.5 text-accent-text">{x}</b>}</span><b className="text-right">{n.toLocaleString("id-ID")}</b></span>)}</Col></Panel>,
  },
  m9l2: {
    bad: <div className="grid w-full max-w-[400px] grid-cols-3 gap-1.5">{["Basic", "Starter", "Plus", "Pro", "Ultimate", "Ultimate+"].map((t) => <span key={t} className="rounded-md border bg-surface p-2 text-[8px] leading-snug text-muted"><b className="text-[12px] text-ink">{t}</b><br />✓ API v2 REST<br />✓ SSO SAML<br />✓ 99,9% SLA<br />✓ Webhook<br />✓ RBAC</span>)}</div>,
    good: <div className="grid w-full max-w-[430px] grid-cols-3 gap-2 text-[11px]">{[["Sendiri", "Rp0", "Kamu jualan sendiri"], ["Tim", "Rp149 rb", "Tim sampai 10 orang"], ["Kantor", "Rp499 rb", "Banyak cabang"]].map(([a, b, c], n) => <span key={a} className={`flex flex-col rounded-xl bg-surface p-3 ${n === 1 ? "border-[3px] border-accent" : "border"}`}><b className="text-[13px]">{a}</b><span className="mb-2 mt-1 min-h-[32px] text-muted">{c}</span><b className="mb-3 text-[16px]">{b}</b><Btn className={n === 1 ? "mt-auto bg-accent !px-1 text-coal" : "mt-auto border !px-1"}>Pilih</Btn></span>)}</div>,
  },
  m9l3: {
    bad: <Panel className="text-center"><b className="text-[18px]">Diskon 20%!</b><p className="my-3 text-bad">Berakhir dalam 04:59</p><Btn className="bg-accent py-4 text-coal">YA, SAYA MAU HEMAT</Btn><p className="mt-3 text-[10px] text-muted/60">Tidak, saya lebih suka bayar mahal</p></Panel>,
    good: <Panel><b className="text-[18px]">Diskon 20% untuk pesanan pertama</b><p className="mb-5 mt-2 text-muted">Berlaku sampai 31 Agustus.</p><div className="grid grid-cols-2 gap-2"><Btn>Ambil diskon</Btn><Btn className="border-[1.5px] border-ink !px-2">Tidak, terima kasih</Btn></div></Panel>,
  },
  m10l1: {
    bad: <Col className="items-center" gap={12}><Panel><span className="mb-3 block h-24 rounded-lg" style={{ background: B }} /><b>Judul artikel</b><Bar className="mt-3" w="60%" /></Panel><p className="text-[14px] italic text-muted">“Tolong dibuat seperti gambar ya.”</p></Col>,
    good: <div className="flex w-full max-w-[440px] flex-col items-center gap-4 sm:flex-row"><Panel className="relative !w-[210px] shrink-0"><span className="mb-3 block h-20 rounded-lg" style={{ background: B }} /><b className="line-clamp-2 text-[13px]">Cara memilih sepatu lari untuk pemula yang sering…</b><Bar className="mt-3" w="60%" /><Pin n={1} className="-right-3 top-8" /><Pin n={2} className="-right-3 top-[122px]" /><Pin n={3} className="-bottom-3 left-6" /></Panel><ol className="space-y-2 text-[13px] leading-snug"><li><b>1.</b> Tanpa foto? Pakai warna kategori.</li><li><b>2.</b> Maksimal 2 baris, lalu titik-titik.</li><li><b>3.</b> Di bawah 640px, lebar penuh.</li></ol></div>,
  },
  m10l2: {
    bad: <div className="grid w-full max-w-[360px] grid-cols-3 items-start gap-3">{[["8px", Y, 90], ["26px", G, 120], ["0", B, 74], ["50%", P, 100], ["14px", "#BBA4FF", 82], ["3px", "#C9E265", 110]].map(([r, c, h], n) => <span key={n} style={{ borderRadius: r as string, background: c as string, height: h as number, border: n % 2 ? "3px dashed #15161a" : "none" }} />)}</div>,
    good: <div className="flex w-full max-w-[440px] flex-col items-center gap-4 sm:flex-row"><Panel className="sel sel-on !w-[190px] shrink-0"><span className="mb-3 block h-20 rounded-lg" style={{ background: Y }} /><b>Kopi Susu</b><p className="text-muted">Rp22.000</p></Panel><pre className="overflow-hidden rounded-xl bg-coal p-4 text-[12.5px] leading-6 text-white">{`<Kartu\n  judul="Kopi Susu"\n  harga={22000}\n  foto={kopi}\n  diskon={false}\n/>`}</pre></div>,
  },
  m11l1: {
    bad: <Panel className="!max-w-[400px]"><p className="mb-24 text-center text-[20px] font-bold">Tanya apa saja!</p><Field className="!h-12 text-muted">|</Field></Panel>,
    good: <Panel className="!max-w-[400px]"><p className="text-[18px] font-bold">Mau mulai dari mana?</p><p className="mb-4 text-[13px] text-muted">Kamu sedang membuka “Notulen rapat Senin”.</p><Col gap={8} className="mb-4">{["Ringkas jadi 5 poin", "Buat daftar tugas per orang", "Tulis email tindak lanjut"].map((t) => <span key={t} className="flex justify-between rounded-lg border px-3 py-2.5 text-[14px] font-medium">{t}<span>→</span></span>)}</Col><Field className="!h-12 text-muted">Atau tulis sendiri…</Field></Panel>,
  },
  m11l2: {
    bad: <Panel className="!max-w-[400px]"><p className="text-[15px]">Total belanja bulan ini <b>Rp1.862.000</b>. Pengeluaran terbesarmu adalah makan di luar.</p></Panel>,
    good: <Panel className="!max-w-[400px]"><p className="text-[15px] leading-relaxed">Total belanja bulan ini <b className="rounded px-1 text-coal" style={{ background: Y }}>Rp1.862.000</b>. Pengeluaran terbesarmu makan di luar <sup className="font-bold text-accent-text">[1]</sup></p><p className="my-3 rounded-lg border p-2.5 text-[13px]">⚠ Struk 12 Maret buram. Cek angkanya.</p><p className="mb-4 text-[12px] text-muted">[1] 14 struk, 1 sampai 31 Maret</p><div className="flex gap-2"><Btn className="flex-1 border">Isi manual</Btn><Btn className="flex-1 bg-accent text-coal">Sudah benar</Btn></div></Panel>,
  },
  m12l1: {
    bad: <div className="grid w-full max-w-[380px] grid-cols-5 gap-2">{Array.from({ length: 15 }, (_, n) => <span key={n} className="h-[88px] rounded-lg border-2 border-ink" style={{ background: [Y, G, B, P, "#BBA4FF"][(n * 3) % 5] }} />)}</div>,
    good: <Panel className="!max-w-[420px]"><p className="text-[19px] font-bold leading-tight">Memangkas pesan travel dari 9 langkah jadi 4</p><p className="my-3 text-[13px] text-muted">Penumpang menelepon admin karena bingung memilih titik jemput.</p><div className="mb-3 flex items-center gap-3"><span className="flex flex-1 gap-1">{Array.from({ length: 9 }, (_, n) => <i key={n} className="h-6 flex-1 rounded-sm bg-track" />)}</span>→<span className="flex w-20 gap-1">{[1, 2, 3, 4].map((n) => <i key={n} className="h-6 flex-1 rounded-sm bg-accent" />)}</span></div><p className="border-t pt-3 text-[12px]"><b>Peran:</b> riset, alur, UI. 3 minggu, bersama 1 developer.</p></Panel>,
  },
  m12l2: {
    bad: <Slide className="text-[7.5px] leading-[1.5] text-muted"><b className="mb-1 text-[11px] text-ink">Proses, Riset, Temuan, Analisis dan Kesimpulan</b>{Array.from({ length: 5 }, (_, n) => <p key={n} className="mb-1">• Pada tahap ini kami melakukan serangkaian kegiatan untuk memahami kebutuhan pengguna secara mendalam melalui wawancara, observasi, serta analisis terhadap berbagai data yang telah dikumpulkan.</p>)}</Slide>,
    good: <Slide className="justify-center"><p className="text-[27px] font-bold leading-[1.15] tracking-tight">4 dari 5 orang berhenti di langkah dua.</p><span className="mt-5 flex gap-2">{[0, 1, 2, 3, 4].map((n) => <i key={n} className={`h-7 w-7 rounded-full ${n < 4 ? "bg-accent" : "bg-track"}`} />)}</span></Slide>,
  },
  m12l3: {
    bad: <Col className="max-w-[320px]"><Bubble>Desain aplikasi berapa, Kak?</Bubble><Bubble me>1 juta aja</Bubble><Bubble>Oke! Sekalian logo ya. Revisi bebas kan?</Bubble><Bubble me>...</Bubble><Bubble>Bayarnya nanti kalau udah launching 🙏</Bubble></Col>,
    good: <Panel className="!max-w-[360px]"><b className="text-[17px]">Penawaran: Aplikasi Laundry Kiloan</b><div className="mt-3 text-[13px]">{[["Isi", "8 layar mobile + prototipe"], ["Tidak termasuk", "Logo, kode"], ["Revisi", "2 kali"], ["Selesai", "15 hari kerja"], ["Bayar", "50% di awal, 50% di akhir"]].map(([a, b]) => <p key={a} className="grid grid-cols-[110px_1fr] border-t py-2"><span className="text-muted">{a}</span><b>{b}</b></p>)}</div></Panel>,
  },
};
