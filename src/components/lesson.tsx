"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppProvider";
import { IconCheck, IconLock } from "@/components/icons";
import { MODULE_COLORS } from "@/lib/moduleStyle";

const CONFETTI = Object.values(MODULE_COLORS);

/** Menahan isi modul yang belum terbuka, dan mencatat modul terakhir dibuka. */
export function LessonGate({ moduleId, children }: { moduleId: string; children: React.ReactNode }) {
  const { modules, hydrated, isModuleUnlocked, setLastOpenedModule } = useApp();
  const idx = modules.findIndex((m) => m.id === moduleId);
  const mod = modules[idx];
  const prev = modules[idx - 1];
  const unlocked = isModuleUnlocked(moduleId);

  useEffect(() => {
    if (hydrated && unlocked) setLastOpenedModule(mod.slug);
  }, [hydrated, unlocked, mod.slug, setLastOpenedModule]);

  if (!hydrated || unlocked || !prev) return <>{children}</>;
  return (
    <div className="wrap grid min-h-[70vh] place-items-center py-16">
      <div className="max-w-md text-center">
        <span className="pop mx-auto grid h-20 w-20 place-items-center rounded-2xl text-coal" style={{ background: MODULE_COLORS[mod.id] }}>
          <IconLock width={32} height={32} />
        </span>
        <h1 className="mt-7 text-3xl font-bold">{mod.title} masih terkunci</h1>
        <p className="mt-4 text-muted">
          Selesaikan dulu “{prev.title}”. Isinya dipakai di modul ini, jadi belajarmu akan jauh lebih ringan.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href={`/lesson/${prev.slug}`} className="btn btn-primary">Buka {prev.title}</Link>
          <Link href="/curriculum" className="btn btn-ghost">Lihat kurikulum</Link>
        </div>
      </div>
    </div>
  );
}

/** Daftar isi modul: menandai lesson yang sedang dibaca dan yang sudah selesai. */
export function Outline({ moduleId }: { moduleId: string }) {
  const { modules, hydrated, isLessonDone, moduleProgressPct } = useApp();
  const mod = modules.find((m) => m.id === moduleId)!;
  const [active, setActive] = useState(mod.lessons[0].id);
  const pct = hydrated ? moduleProgressPct(mod.id) : 0;

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-20% 0px -70% 0px" },
    );
    mod.lessons.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [mod]);

  return (
    <nav aria-label="Daftar lesson">
      <div className="mb-4 flex items-center gap-3 text-sm">
        <span className="bar flex-1">
          <span style={{ transform: `scaleX(${pct / 100})` }} />
        </span>
        <span className="text-muted">{pct}%</span>
      </div>
      <ol className="border-l-2" style={{ borderColor: "var(--line)" }}>
        {mod.lessons.map((l) => {
          const on = active === l.id;
          return (
            <li key={l.id} className="relative">
              <span
                className={`absolute -left-[2px] bottom-1.5 top-1.5 w-[3px] origin-top bg-accent transition-transform duration-500 ease-out ${on ? "" : "scale-y-0"}`}
              />
              <a
                href={`#${l.id}`}
                aria-current={on ? "true" : undefined}
                className={`flex items-start gap-2 py-2.5 pl-4 text-[14.5px] leading-snug transition-colors ${on ? "font-semibold" : "text-muted hover:text-ink"}`}
              >
                <span className="flex-1">{l.title}</span>
                {hydrated && isLessonDone(l.id) && (
                  <span className="pop mt-0.5 text-ok"><IconCheck width={16} height={16} /><span className="sr-only">selesai</span></span>
                )}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function DoneButton({ lessonId }: { lessonId: string }) {
  const { isLessonDone, toggleLesson, hydrated } = useApp();
  const done = hydrated && isLessonDone(lessonId);
  const [burst, setBurst] = useState(0);
  return (
    <div className="relative">
      <button
        onClick={() => {
          if (!done) setBurst((b) => b + 1);
          toggleLesson(lessonId);
        }}
        aria-pressed={done}
        className={`btn w-full !min-h-[60px] text-base ${done ? "bg-ok text-surface" : "btn-primary"}`}
      >
        {done ? <><IconCheck width={20} height={20} /> Lesson selesai</> : "Tandai lesson ini selesai"}
      </button>
      {burst > 0 && (
        <span key={burst} className="confetti pointer-events-none" aria-hidden="true">
          {Array.from({ length: 22 }, (_, i) => {
            const a = (i / 22) * Math.PI * 2;
            const d = 90 + ((i * 47) % 110);
            return (
              <i
                key={i}
                style={{
                  background: CONFETTI[i % CONFETTI.length],
                  "--x": `${Math.cos(a) * d * 1.6}px`,
                  "--y": `${Math.sin(a) * d - 40}px`,
                  "--rot": `${(i * 97) % 540}deg`,
                } as React.CSSProperties}
              />
            );
          })}
        </span>
      )}
    </div>
  );
}
