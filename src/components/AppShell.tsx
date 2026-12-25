"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { flushSync } from "react-dom";
import { useApp } from "@/context/AppProvider";
import {
  IconHome, IconMap, IconPlay, IconFolder, IconCalendar, IconSearch, IconSun, IconMoon, IconArrowRight,
} from "@/components/icons";

const SearchModal = dynamic(() => import("@/components/SearchModal"), { ssr: false });

const NAV = [
  { href: "/dashboard", label: "Belajar", icon: IconHome },
  { href: "/curriculum", label: "Kurikulum", icon: IconMap },
  { href: "/playground", label: "Playground", icon: IconPlay },
  { href: "/portfolio", label: "Portfolio", icon: IconFolder },
  { href: "/daily-plan", label: "Rencana", icon: IconCalendar },
  { href: "/glossary", label: "Glosarium", icon: null },
];

function Logo() {
  return (
    <Link href="/" className="group flex min-h-[44px] items-center gap-3" aria-label="UX Mastery Lab, ke beranda">
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
        <rect x="4" y="4" width="26" height="26" className="fill-accent" />
        <path
          d="M10 11v7a5 5 0 0 0 5 5h0a5 5 0 0 0 5-5v-7m0 12 5-6"
          fill="none" stroke="#15161a" strokeWidth="3.4" strokeLinecap="square"
          className="transition-transform duration-500 ease-out group-hover:-translate-y-0.5"
        />
        {[[1, 1], [27, 1], [1, 27], [27, 27]].map(([x, y]) => (
          <rect key={`${x}${y}`} x={x} y={y} width="6" height="6" strokeWidth="1.6" className="fill-surface stroke-ink" />
        ))}
      </svg>
      <span className="whitespace-nowrap text-[15px] font-bold tracking-tight">UX Mastery Lab</span>
    </Link>
  );
}

function ThemeToggle() {
  const { theme, toggleTheme, hydrated } = useApp();
  const onClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const root = document.documentElement;
    root.style.setProperty("--tx", `${r.left + r.width / 2}px`);
    root.style.setProperty("--ty", `${r.top + r.height / 2}px`);
    const swap = () => {
      flushSync(toggleTheme);
      root.classList.toggle("dark", theme !== "dark");
    };
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (doc.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      doc.startViewTransition(swap);
    } else swap();
  };
  const dark = hydrated && theme === "dark";
  return (
    <button
      onClick={onClick}
      className="grid h-11 w-11 place-items-center rounded-lg transition-colors hover:bg-track"
      aria-label={dark ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
    >
      <span key={String(dark)} className="pop">
        {dark ? <IconSun width={19} height={19} /> : <IconMoon width={19} height={19} />}
      </span>
    </button>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const [search, setSearch] = useState(false);
  const pathname = usePathname();
  const { modules, lastOpenedModule, totalProgressPct, hydrated } = useApp();
  const target = `/lesson/${lastOpenedModule ?? modules[0].slug}`;
  const isActive = (href: string) =>
    pathname.startsWith(href) || (href === "/curriculum" && pathname.startsWith("/lesson"));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (e.key === "/" && !el?.closest("input, textarea, select, [contenteditable]")) {
        e.preventDefault();
        setSearch(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#isi"
        className="btn btn-primary fixed left-4 top-3 z-[70] -translate-y-24 focus:translate-y-0"
      >
        Lompat ke isi
      </a>
      <header className="sticky top-0 z-40 border-b bg-canvas">
        <div className="wrap flex h-16 items-center gap-2">
          <Logo />
          <nav className="ml-6 hidden h-full items-stretch lg:flex" aria-label="Navigasi utama">
            {NAV.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={isActive(href) ? "page" : undefined}
                className="group relative flex items-center px-3 text-[14.5px] font-medium"
              >
                {label}
                <span
                  className={`absolute inset-x-3 bottom-0 h-[3px] origin-left bg-accent transition-transform duration-500 ease-out ${
                    isActive(href) ? "" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-1">
            <button
              onClick={() => setSearch(true)}
              className="flex h-11 items-center gap-2.5 rounded-lg px-3 text-sm text-muted transition-colors hover:bg-track"
              aria-label="Cari materi"
            >
              <IconSearch width={19} height={19} />
              <kbd className="hidden rounded border px-1.5 font-sans text-xs xl:block">/</kbd>
            </button>
            <ThemeToggle />
            <Link href={target} className="btn btn-primary btn-sm ml-2 hidden sm:inline-flex">
              {hydrated && totalProgressPct > 0 ? "Lanjutkan" : "Mulai belajar"}
              <IconArrowRight width={16} height={16} />
            </Link>
          </div>
        </div>
      </header>

      <main id="isi" className="flex-1">
        <div key={pathname} className="page-enter">
          {children}
        </div>
      </main>

      <footer className="border-t pb-24 pt-12 lg:pb-12">
        <div className="wrap flex flex-wrap items-start justify-between gap-x-16 gap-y-8">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-3 text-[15px] leading-relaxed text-muted">
              Belajar UI/UX pelan-pelan sampai paham alasannya. Progresmu tersimpan di perangkat ini, tanpa akun.
            </p>
          </div>
          <nav className="grid grid-cols-2 gap-x-12 text-[15px]" aria-label="Navigasi footer">
            {NAV.map(({ href, label }) => (
              <Link key={href} href={href} className="flex min-h-[40px] items-center hover:text-accent-text">
                {label}
              </Link>
            ))}
          </nav>
          <p className="w-full text-sm text-muted">Foto dari Unsplash. Ilustrasi digambar langsung dengan SVG.</p>
        </div>
      </footer>

      <nav
        className="fixed inset-x-0 bottom-0 z-40 border-t bg-surface pb-[env(safe-area-inset-bottom)] lg:hidden"
        aria-label="Navigasi bawah"
      >
        <div className="mx-auto flex max-w-lg">
          {NAV.slice(0, 5).map(({ href, label, icon: Icon }) => {
            const on = isActive(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={on ? "page" : undefined}
                className={`relative flex min-h-[60px] flex-1 flex-col items-center justify-center gap-1 text-[11.5px] font-medium ${
                  on ? "" : "text-muted"
                }`}
              >
                <span
                  className={`absolute inset-x-3 top-0 h-[3px] bg-accent transition-transform duration-500 ease-out ${
                    on ? "" : "scale-x-0"
                  }`}
                />
                {Icon && <Icon width={21} height={21} />}
                {label}
              </Link>
            );
          })}
        </div>
      </nav>

      {search && <SearchModal onClose={() => setSearch(false)} />}
    </div>
  );
}
