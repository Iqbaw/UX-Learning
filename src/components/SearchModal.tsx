"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { searchItems, type SearchItem } from "@/lib/search";
import { IconSearch, IconClose } from "@/components/icons";

const SUGGESTIONS = [
  "Typography", "Spacing", "Auto Layout", "User Flow", "Wireframe", "Research",
  "Design System", "Accessibility", "Landing Page", "Portfolio", "Freelance",
];

export default function SearchModal({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState<SearchItem[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [cursor, setCursor] = useState(0);
  const router = useRouter();
  const results = useMemo(() => searchItems(query, index ?? []), [query, index]);

  useEffect(() => {
    ref.current?.showModal();
    fetch("/search.json")
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then(setIndex)
      .catch(() => setFailed(true));
  }, []);
  useEffect(() => setCursor(0), [query]);

  const go = (href: string) => {
    onClose();
    router.push(href);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (results.length === 0) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      setCursor((c) => (c + step + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      go(results[cursor].href);
    }
  };

  return (
    <dialog
      ref={ref}
      className="modal fixed inset-x-0 top-0 mx-auto w-full max-w-xl p-4 sm:top-[10vh]"
      aria-label="Cari materi"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      <div className="card overflow-hidden">
        <div className="flex items-center gap-3 border-b px-4">
          <IconSearch className="shrink-0 text-muted" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Mau belajar apa?"
            className="h-14 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted"
            aria-label="Kata kunci pencarian"
            aria-controls="hasil-cari"
          />
          <button onClick={onClose} className="grid h-11 w-11 place-items-center" aria-label="Tutup pencarian">
            <IconClose width={18} height={18} />
          </button>
        </div>
        <div className="scroll-thin max-h-[60vh] overflow-y-auto p-3" id="hasil-cari">
          {query.trim() === "" ? (
            <div className="flex flex-wrap gap-2 p-1">
              {SUGGESTIONS.map((s) => (
                <button key={s} onClick={() => setQuery(s)} className="chip">
                  {s}
                </button>
              ))}
            </div>
          ) : failed ? (
            <p className="p-5 text-muted">Pencarian gagal dimuat. Cek koneksimu, lalu buka lagi.</p>
          ) : !index ? (
            <p className="p-5 text-muted">Menyiapkan pencarian…</p>
          ) : results.length === 0 ? (
            <p className="p-5 text-muted">
              Belum ada materi untuk “{query}”. Coba kata yang lebih umum, misalnya “warna”.
            </p>
          ) : (
            <ul>
              {results.map((r, i) => (
                <li key={r.href + i}>
                  <button
                    onClick={() => go(r.href)}
                    onMouseEnter={() => setCursor(i)}
                    className={`flex w-full items-baseline gap-3 rounded-lg px-3 py-2.5 text-left ${
                      i === cursor ? "bg-ink text-canvas" : ""
                    }`}
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[15px] font-semibold">{r.title}</span>
                      <span className="block truncate text-[13px] opacity-75">{r.subtitle}</span>
                    </span>
                    <span className="shrink-0 text-xs opacity-75">{r.kind}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </dialog>
  );
}
