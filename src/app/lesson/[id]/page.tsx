import Link from "next/link";
import { curriculum } from "@/data/curriculum";
import { SKILL_LABELS } from "@/lib/skills";
import { MODULE_COLORS } from "@/lib/moduleStyle";
import type { Lesson } from "@/lib/types";
import { Poster } from "@/components/Poster";
import { Compare } from "@/components/Compare";
import { FIGURES } from "@/components/figures";
import { Quiz } from "@/components/Quiz";
import { Checklist } from "@/components/Checklist";
import { DoneButton, LessonGate, Outline } from "@/components/lesson";
import { LevelBadge, Rise } from "@/components/ui";
import { IconArrowRight, IconClock } from "@/components/icons";

export function generateStaticParams() {
  return curriculum.map((m) => ({ id: m.slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: { params: { id: string } }) {
  const mod = curriculum.find((m) => m.slug === params.id);
  return { title: `${mod?.title} · UX Mastery Lab`, description: mod?.description };
}

const DEMO_HASH: Record<string, string> = {
  typography: "typography",
  spacing: "spacing",
  contrast: "contrast",
  buttonstate: "components",
  userflow: "userflow",
  wireframe: "wireframe",
};

function List({ items, mark = "accent" }: { items: string[]; mark?: "accent" | "bad" }) {
  return (
    <ul className="mt-4 grid gap-2.5">
      {items.map((t) => {
        const at = t.indexOf(":");
        const lead = at > 0 && at < 42 ? t.slice(0, at + 1) : "";
        return (
          <li key={t} className="flex gap-3.5 leading-relaxed">
            <span className={`mt-[.6em] h-2 w-2 shrink-0 ${mark === "bad" ? "rotate-45 bg-bad" : "bg-accent"}`} aria-hidden="true" />
            <span>
              {lead && <b className="font-semibold">{lead}</b>}
              {lead ? t.slice(at + 1) : t}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function LessonArticle({ lesson, color }: { lesson: Lesson; color: string }) {
  const fig = FIGURES[lesson.id];
  return (
    <article id={lesson.id} className="border-t pt-12 first:border-0 first:pt-0 [&+article]:mt-20">
      <header>
        <h2 className="text-[1.75rem] font-bold leading-[1.15] sm:text-4xl">{lesson.title}</h2>
        <p className="mt-4 flex items-center gap-2 text-[15px] text-muted">
          <IconClock width={16} height={16} className="mt-1 shrink-0 self-start" /> {lesson.estimatedMinutes} menit. {lesson.objective}
        </p>
      </header>

      <p className="mt-8 text-xl leading-relaxed sm:text-[1.4rem] sm:leading-[1.6]">{lesson.hook}</p>

      <div data-r="wipe" className="my-10 rounded-2xl p-6 text-coal sm:p-9" style={{ background: color }}>
        <h3 className="text-[15px] font-semibold">Bayangkan begini</h3>
        <p className="mt-2 text-lg font-medium leading-relaxed sm:text-xl">{lesson.analogy}</p>
      </div>

      <div className="grid gap-9 text-[17px] leading-[1.75]">
        {lesson.sections.slice(0, 2).map((s) => (
          <section key={s.heading} data-r="up">
            <h3 className="text-[1.35rem] font-bold leading-snug">{s.heading}</h3>
            <p className="mt-2.5">{s.body}</p>
            {s.list && <List items={s.list} />}
          </section>
        ))}
      </div>

      <div data-r="up" className="my-12">
        <Compare id={lesson.id} bad={fig.bad} good={fig.good} badText={lesson.badExample} goodText={lesson.goodExample} />
      </div>

      <div className="grid gap-9 text-[17px] leading-[1.75]">
        {lesson.sections.slice(2).map((s) => (
          <section key={s.heading} data-r="up">
            <h3 className="text-[1.35rem] font-bold leading-snug">{s.heading}</h3>
            <p className="mt-2.5">{s.body}</p>
            {s.list && <List items={s.list} />}
          </section>
        ))}
      </div>

      <section className="mt-14">
        <h3 className="text-[1.35rem] font-bold leading-snug">{lesson.steps.title}</h3>
        <ol className="relative mt-6 grid gap-6">
          <span className="absolute bottom-6 left-[19px] top-4 w-[2px] bg-track" aria-hidden="true" />
          {lesson.steps.items.map((s, i) => (
            <li key={s} data-r="left" style={{ "--i": i } as React.CSSProperties} className="relative flex gap-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-ink font-bold text-canvas">{i + 1}</span>
              <p className="pt-1.5 text-[16.5px] leading-relaxed">{s}</p>
            </li>
          ))}
        </ol>
      </section>

      <section data-r="up" className="mt-14 rounded-2xl bg-ink p-6 text-canvas sm:p-9">
        <h3 className="text-xl font-bold">Yang perlu kamu ingat</h3>
        <ul className="mt-5 grid gap-4">
          {lesson.takeaways.map((t) => (
            <li key={t} className="flex gap-4 text-[17px] font-medium leading-snug">
              <span className="mt-1 h-4 w-4 shrink-0" style={{ background: color }} aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>
        <p className="mt-7 border-t border-canvas/25 pt-6 text-[15.5px] leading-relaxed">{lesson.designerMahal}</p>
      </section>

      <div className="mt-12 grid gap-10 sm:grid-cols-2">
        <section>
          <h3 className="text-lg font-bold">Yang sering keliru</h3>
          <List items={lesson.commonMistakes} mark="bad" />
        </section>
        <section>
          <h3 className="text-lg font-bold">Latihan</h3>
          <List items={lesson.practice} />
        </section>
      </div>

      {lesson.miniDemo.type !== "none" && (
        <Link
          href={`/playground#${DEMO_HASH[lesson.miniDemo.type]}`}
          prefetch={false}
          className="group mt-10 flex items-center gap-5 rounded-2xl border-[1.5px] border-ink p-5 transition-colors duration-300 hover:bg-ink hover:text-canvas"
        >
          <span className="flex-1">
            <b className="block text-[17px]">{lesson.miniDemo.title}</b>
            <span className="text-[15px]">{lesson.miniDemo.description}</span>
          </span>
          <IconArrowRight className="shrink-0 transition-transform duration-300 group-hover:translate-x-1.5" />
        </Link>
      )}

      <section className="card mt-10 p-5 sm:p-8">
        <h3 className="mb-5 text-xl font-bold">Uji pemahamanmu</h3>
        <Quiz questions={lesson.quiz} />
      </section>

      <section className="mb-8 mt-10">
        <h3 className="mb-3 text-lg font-bold">Sebelum lanjut, pastikan</h3>
        <Checklist storageKey={lesson.id} items={lesson.checklist} />
      </section>
      <DoneButton lessonId={lesson.id} />
    </article>
  );
}

export default function LessonPage({ params }: { params: { id: string } }) {
  const at = curriculum.findIndex((m) => m.slug === params.id);
  const mod = curriculum[at];
  const prev = curriculum[at - 1];
  const next = curriculum[at + 1];
  const color = MODULE_COLORS[mod.id];

  return (
    <LessonGate moduleId={mod.id}>
      <span className="read-progress fixed inset-x-0 top-16 z-40 h-[3px] bg-accent" aria-hidden="true" />
      <header className="text-coal" style={{ background: color }}>
        <div className="wrap grid items-center gap-8 py-10 md:grid-cols-[1fr_minmax(260px,400px)] md:py-14">
          <div>
            <p className="text-[15px] font-medium">
              <Link href="/curriculum" className="underline underline-offset-4">Kurikulum</Link>, bulan {mod.month}
            </p>
            <h1 className="mt-4 text-[2.4rem] font-bold leading-[1.05] sm:text-6xl"><Rise text={mod.title} /></h1>
            <p className="mt-5 max-w-[54ch] text-[17px] leading-relaxed">{mod.description}</p>
            <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] font-semibold">
              <LevelBadge level={mod.level} />
              <span>{mod.lessons.length} lesson</span>
              <span>sekitar {mod.estimatedHours} jam dengan latihan</span>
            </p>
          </div>
          <Poster id={mod.id} className="live" />
        </div>
      </header>

      <div className="wrap mt-12 grid gap-12 lg:grid-cols-[260px_minmax(0,720px)] lg:justify-between xl:grid-cols-[280px_minmax(0,760px)]">
        <aside className="lg:sticky lg:top-28 lg:max-h-[calc(100vh-140px)] lg:self-start lg:overflow-y-auto lg:pr-2">
          <Outline moduleId={mod.id} />
          <p className="mt-6 hidden text-sm text-muted lg:block">Melatih {mod.skills.map((s) => SKILL_LABELS[s]).join(", ")}.</p>
        </aside>

        <div className="min-w-0">
          {mod.lessons.map((l) => <LessonArticle key={l.id} lesson={l} color={color} />)}

          <section className="mt-24 border-t pt-12">
            <h2 className="text-3xl font-bold sm:text-4xl">Proyek: {mod.project.title}</h2>
            <p className="mt-4 text-[17px] leading-relaxed">{mod.project.brief}</p>
            <div className="mt-6 grid gap-10 sm:grid-cols-2">
              <div>
                <h3 className="text-lg font-bold">Yang dikumpulkan</h3>
                <List items={mod.project.deliverables} />
              </div>
              <div>
                <h3 className="mb-3 text-lg font-bold">Kamu lulus modul ini kalau</h3>
                <Checklist storageKey={`module:${mod.id}`} items={mod.checklist} />
              </div>
            </div>
          </section>

          <nav className="mt-16 grid gap-4 sm:grid-cols-2" aria-label="Modul lain">
            {prev ? (
              <Link href={`/lesson/${prev.slug}`} className="card p-5 transition-colors hover:border-ink">
                <span className="text-sm text-muted">Modul sebelumnya</span>
                <b className="mt-1 block text-lg">{prev.title}</b>
              </Link>
            ) : <span />}
            {next && (
              <Link
                href={`/lesson/${next.slug}`}
                className="group flex items-center gap-4 rounded-2xl p-5 text-coal"
                style={{ background: MODULE_COLORS[next.id] }}
              >
                <span className="flex-1">
                  <span className="text-sm">Modul berikutnya</span>
                  <b className="mt-1 block text-lg">{next.title}</b>
                </span>
                <IconArrowRight className="transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>
            )}
          </nav>
        </div>
      </div>
    </LessonGate>
  );
}
