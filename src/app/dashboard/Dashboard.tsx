"use client";

import Link from "next/link";
import { useApp } from "@/context/AppProvider";
import { computeSkillScores } from "@/lib/skills";
import { DailyChecklist } from "@/components/DailyChecklist";
import { ProgressRing } from "@/components/ProgressRing";
import { SkillBars } from "@/components/SkillBars";
import { Rise } from "@/components/ui";
import { IconArrowRight, IconFlame } from "@/components/icons";

export function Dashboard({ posters }: { posters: Record<string, React.ReactNode> }) {
  const {
    modules, hydrated, lastOpenedModule, completedLessons, completedModules, totalProgressPct, streak,
    isLessonDone, isModuleUnlocked,
  } = useApp();

  // Lanjut dari modul terakhir; kalau sudah selesai, modul terbuka berikutnya.
  const last = modules.find((m) => m.slug === lastOpenedModule);
  const pending = (m: (typeof modules)[number]) => m.lessons.some((l) => !isLessonDone(l.id));
  const current =
    (hydrated && ((last && pending(last) && last) || modules.find((m) => isModuleUnlocked(m.id) && pending(m)))) || modules[0];
  const nextLesson = current.lessons.find((l) => !(hydrated && isLessonDone(l.id))) ?? current.lessons[0];
  const fresh = !hydrated || completedLessons.length === 0;
  const allDone = hydrated && completedModules.length === modules.length;
  const scores = computeSkillScores(modules, hydrated ? completedLessons : []);

  return (
    <div className="wrap pb-24 pt-10 sm:pt-14">
      <h1 className="text-4xl font-bold leading-[1.06] sm:text-6xl">
        <Rise text={allDone ? "Semua modul selesai. Hebat!" : fresh ? "Mulai dari sini, pelan-pelan saja." : "Lanjut dari tempat terakhir."} />
      </h1>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.7fr_1fr]">
        <Link href={`/lesson/${current.slug}#${nextLesson.id}`} className="group card grid overflow-hidden sm:grid-cols-2">
          <div className="[&>.poster]:h-full [&>.poster]:rounded-none">{posters[current.id]}</div>
          <div className="flex flex-col p-6 sm:p-8">
            <p className="text-[15px] text-muted">Bulan {current.month}, {current.title}</p>
            <h2 className="mt-3 text-2xl font-bold leading-snug">{nextLesson.title}</h2>
            <p className="mt-2 text-[15px] text-muted">{nextLesson.minutes} menit baca</p>
            <span className="mt-auto flex items-center gap-2 pt-8 font-semibold text-accent-text">
              {fresh ? "Mulai baca" : "Lanjut baca"}
              <IconArrowRight width={18} height={18} className="transition-transform duration-300 group-hover:translate-x-1.5" />
            </span>
          </div>
        </Link>

        <section className="card flex items-center gap-x-7 p-6 sm:p-8" aria-label="Progresmu">
          <ProgressRing value={hydrated ? totalProgressPct : 0} label="kurikulum selesai" />
          <dl className="grid gap-4">
            <div>
              <dd className="flex items-center gap-1.5 text-3xl font-bold"><IconFlame className="text-accent-text" /> {hydrated ? streak : 0}</dd>
              <dt className="text-[15px] text-muted">hari berturut-turut</dt>
            </div>
            <div>
              <dd className="text-3xl font-bold">{hydrated ? completedModules.length : 0}</dd>
              <dt className="text-[15px] text-muted">modul selesai</dt>
            </div>
          </dl>
        </section>
      </div>

      <div className="mt-14 grid gap-14 lg:grid-cols-[1fr_1.5fr]">
        <section>
          <div className="mb-4 flex items-baseline justify-between gap-4">
            <h2 className="text-2xl font-bold">Hari ini</h2>
            <Link href="/daily-plan" className="link text-[15px]">Lihat rencana</Link>
          </div>
          <DailyChecklist compact />
        </section>
        <section>
          <h2 className="mb-1 text-2xl font-bold">Kemampuan yang terlatih</h2>
          <p className="mb-6 text-[15px] text-muted">Naik setiap kali kamu menyelesaikan lesson yang melatihnya.</p>
          <SkillBars scores={scores} />
        </section>
      </div>
    </div>
  );
}
