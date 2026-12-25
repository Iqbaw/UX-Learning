export default function Loading() {
  return (
    <div className="wrap pt-14" role="status" aria-label="Memuat halaman">
      <div className="h-14 w-3/4 max-w-2xl animate-pulse rounded-lg bg-track" />
      <div className="mt-6 h-5 w-1/2 max-w-md animate-pulse rounded bg-track" />
      <div className="mt-14 h-80 animate-pulse rounded-2xl bg-track" />
    </div>
  );
}
