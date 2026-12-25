import Link from "next/link";

export default function NotFound() {
  return (
    <div className="dots">
      <div className="wrap grid min-h-[76vh] content-center justify-items-start py-16">
        <div className="sel sel-on mb-10 border-2 border-dashed border-muted px-12 py-9 text-7xl font-bold sm:text-9xl" aria-hidden="true">404</div>
        <h1 className="max-w-[18ch] text-4xl font-bold sm:text-5xl">Bingkai ini kosong.</h1>
        <p className="mt-4 max-w-[46ch] text-lg text-muted">Halamannya mungkin sudah pindah, atau alamatnya salah ketik.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/curriculum" className="btn btn-primary">Buka kurikulum</Link>
          <Link href="/" className="btn btn-ghost">Ke beranda</Link>
        </div>
      </div>
    </div>
  );
}
