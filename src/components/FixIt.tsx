"use client";

import { useEffect, useRef, useState } from "react";

const FIXES = [
  { id: "hirarki", label: "Hierarki", why: "Harga dibesarkan, keterangan dikecilkan. Sekarang mata tahu harus mulai dari mana." },
  { id: "jarak", label: "Jarak", why: "Semua jarak jadi kelipatan 8. Yang berhubungan didekatkan, yang berbeda dijauhkan." },
  { id: "warna", label: "Warna", why: "Empat warna jadi satu. Warna kuat hanya dipakai untuk hal yang bisa ditekan." },
  { id: "kontras", label: "Kontras", why: "Teks pucat digelapkan sampai lolos 4,5 banding 1, jadi terbaca di bawah matahari." },
  { id: "tombol", label: "Tombol", why: "“Submit” diganti kata kerja yang jelas, dan ukurannya pas untuk jempol." },
] as const;
type Id = (typeof FIXES)[number]["id"];

function Gap({ good, bad, on, show }: { good: number; bad: number; on: boolean; show: boolean }) {
  return (
    <div
      className="flex items-center justify-end overflow-visible pr-1.5 text-[11px] font-semibold leading-none text-[#B8300C]"
      style={{
        height: on ? good : bad,
        background: show ? "rgba(255,92,46,.2)" : "transparent",
        transition: "height .7s var(--ease), background .5s",
      }}
    >
      <span style={{ opacity: show ? 1 : 0, transition: "opacity .3s" }}>{good}</span>
    </div>
  );
}

export function FixIt() {
  const [on, setOn] = useState<Partial<Record<Id, boolean>>>({});
  const [last, setLast] = useState<Id | null>(null);
  const touched = useRef(false);

  // Main sendiri sekali, berhenti begitu pengunjung ikut memegang.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers = FIXES.map((f, i) =>
      setTimeout(() => {
        if (touched.current) return;
        setOn((p) => ({ ...p, [f.id]: true }));
        setLast(f.id);
      }, 1500 + i * 1700),
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  const count = FIXES.filter((f) => on[f.id]).length;
  const flip = (id: Id) => {
    touched.current = true;
    setOn((p) => ({ ...p, [id]: !p[id] }));
    setLast(id);
  };
  const { hirarki: h, jarak: j, warna: w, kontras: k, tombol: t } = on;
  const red = last === "jarak" && !!j;
  const ease = "font-size .7s var(--ease), color .5s, background .5s, padding .7s var(--ease), min-height .7s var(--ease), border-radius .7s var(--ease)";

  return (
    <div className="mx-auto w-full max-w-[400px] lg:max-w-[420px]">
      <div className="mb-3 flex justify-between text-sm font-medium">
        <span className="text-accent-text">Kartu produk</span>
        <span className="text-muted">{count} dari 5 dibenahi</span>
      </div>
      <div className="sel sel-on">
        <div
          aria-hidden="true"
          className="h-[404px] overflow-hidden text-[#15161A]"
          style={{ background: w ? "#fff" : "#DDF6C8", padding: j ? 24 : "19px 7px 11px 13px", transition: ease }}
        >
          <svg viewBox="0 0 360 150" className="block w-full" style={{ background: w ? "#F3E9DC" : "#FF8AC4", borderRadius: j ? 12 : 2, transition: "background .5s, border-radius .7s" }}>
            <path d="M144 34h72l-9 104q-1 8-9 8h-36q-8 0-9-8Z" fill="#fff" opacity=".75" />
            <path d="M148 62h64l-6 74q-1 6-7 6h-38q-6 0-7-6Z" fill="#C98A52" />
            <path d="M151 104q14-10 29 0t29 0l-3 32q-1 6-7 6h-38q-6 0-7-6Z" fill="#5B2E16" />
            <g className="ice"><rect x="158" y="66" width="18" height="18" rx="4" fill="#fff" opacity=".7" transform="rotate(-12 167 75)" /><rect x="184" y="72" width="16" height="16" rx="4" fill="#fff" opacity=".6" transform="rotate(16 192 80)" /></g>
            <path d="M188 60 204 12h18" fill="none" stroke="#15161A" strokeWidth="6" strokeLinecap="round" />
            <path d="M136 34h88" stroke="#15161A" strokeWidth="6" strokeLinecap="round" />
          </svg>
          <Gap good={16} bad={5} on={!!j} show={red} />
          <p style={{ fontSize: h ? 16 : 17, fontWeight: h ? 500 : 700, lineHeight: 1.3, color: w ? "#15161A" : "#C026D3", transition: ease }}>Kopi Susu Gula Aren</p>
          <Gap good={8} bad={2} on={!!j} show={red} />
          <p style={{ fontSize: h ? 34 : 17, fontWeight: 700, lineHeight: 1.1, letterSpacing: h ? "-.03em" : 0, color: w ? "#15161A" : "#0F9D58", transition: ease }}>Rp22.000</p>
          <Gap good={8} bad={13} on={!!j} show={red} />
          <p style={{ fontSize: h ? 14 : 17, fontWeight: h ? 400 : 700, lineHeight: 1.5, color: k ? "#52565F" : w ? "#C6CAD2" : "#E0B400", transition: ease }}>
            Espresso, susu segar, dan gula aren asli.
          </p>
          <Gap good={24} bad={64} on={!!j} show={red} />
          <div className="flex">
            <span
              className="grid place-items-center overflow-hidden whitespace-nowrap font-semibold"
              style={{
                width: t ? "100%" : 84,
                minHeight: t ? 50 : 26,
                fontSize: t ? 16 : 12,
                borderRadius: t ? 12 : 3,
                background: w ? "#FF5C2E" : "#3B6BFF",
                color: k ? "#15161A" : w ? "#FFC2AF" : "#8FAEFF",
                transition: `${ease}, width .7s var(--ease)`,
              }}
            >
              {t ? "Tambah ke pesanan" : "Submit"}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Benahi kartu">
        {FIXES.map((f) => (
          <button key={f.id} className="chip !min-h-[44px] !text-sm" aria-pressed={!!on[f.id]} onClick={() => flip(f.id)}>
            {f.label}
          </button>
        ))}
        {
          <button
            disabled={count === 0}
            className="min-h-[44px] px-2 text-sm font-semibold text-muted underline underline-offset-4 transition-opacity hover:text-ink disabled:opacity-0"
            onClick={() => {
              touched.current = true;
              setOn({});
              setLast(null);
            }}
          >
            Ulang
          </button>
        }
      </div>
      <p className="mt-4 min-h-[72px] text-[15px] leading-relaxed" aria-live="polite">
        {last && on[last] ? FIXES.find((f) => f.id === last)!.why : "Tekan satu per satu. Lihat kartunya membaik dan baca alasannya."}
      </p>
    </div>
  );
}
