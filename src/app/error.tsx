"use client";

import Link from "next/link";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="wrap grid min-h-[70vh] content-center py-16">
      <h1 className="max-w-[16ch] text-4xl font-bold sm:text-6xl">Halaman ini gagal dimuat.</h1>
      <p className="mt-5 max-w-[50ch] text-lg text-muted">Progres belajarmu aman, karena tersimpan di perangkat ini. Coba muat lagi.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button onClick={reset} className="btn btn-primary">Muat lagi</button>
        <Link href="/" className="btn btn-ghost">Ke beranda</Link>
      </div>
    </div>
  );
}
