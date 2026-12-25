import Link from "next/link";
import { curriculum } from "@/data/curriculum";
import { Compare } from "@/components/Compare";
import { ContrastBand } from "@/components/ContrastBand";
import { FIGURES } from "@/components/figures";
import { FixIt } from "@/components/FixIt";
import { Poster } from "@/components/Poster";
import { Quiz } from "@/components/Quiz";
import { StartButton } from "@/components/StartButton";
import { Rise } from "@/components/ui";
import { IconArrowRight } from "@/components/icons";

const lessons = curriculum.flatMap((m) => m.lessons);
const sample = lessons.find((l) => l.id === "m1l2")!;
const quizCount = lessons.reduce((n, l) => n + l.quiz.length, 0);

function Photo({ name, alt, w, h, className = "" }: { name: string; alt: string; w: number; h: number; className?: string }) {
  return (
    <img
      src={`/photos/${name}-1120.webp`}
      srcSet={`/photos/${name}-560.webp 560w, /photos/${name}-1120.webp 1120w`}
      sizes="(min-width: 1024px) 46vw, 92vw"
      width={w}
      height={h}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

export default function LandingPage() {
  return (
    <>
      <section className="dots border-b">
        <div className="wrap grid items-center gap-x-12 gap-y-14 pb-16 pt-12 lg:min-h-[calc(100vh-64px)] lg:grid-cols-[1.25fr_1fr] lg:py-14">
          <div>
            <h1 className="text-[2.7rem] font-bold leading-[1.02] tracking-[-0.045em] sm:text-7xl xl:text-[5.4rem]">
              <Rise text="Tahu persis kenapa sebuah desain terasa pas." />
            </h1>
            <p className="mt-7 max-w-[50ch] text-lg leading-relaxed text-muted sm:text-xl">
              Belajar UI/UX dari nol selama 12 bulan, dalam bahasa sehari-hari. Lihat contohnya, coba sendiri di browser, lalu pahami alasannya.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <StartButton />
              <Link href="/curriculum" className="btn btn-ghost !min-h-[56px] !px-7 !text-base">Lihat kurikulum</Link>
            </div>
            <p className="mt-6 text-[15px] text-muted">Tanpa akun. Progresmu tersimpan di perangkat ini.</p>
          </div>
          <FixIt />
        </div>
      </section>

      <section className="wrap py-24 sm:py-32">
        <div className="grid items-end gap-6 lg:grid-cols-2">
          <h2 className="text-4xl font-bold leading-[1.06] sm:text-6xl">Satu topik setiap bulan.</h2>
          <p className="max-w-[52ch] text-[17px] leading-relaxed text-muted lg:justify-self-end">
            {curriculum.length} modul, {lessons.length} lesson, {quizCount} soal latihan. Setiap modul memakai bekal dari modul sebelumnya, dan ditutup dengan satu proyek untuk portfolio.
          </p>
        </div>
        <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-7 md:grid-cols-3 xl:grid-cols-4">
          {curriculum.map((m, i) => (
            <li key={m.id} data-r="up" style={{ "--i": i % 4 } as React.CSSProperties}>
              <Link href={`/curriculum#${m.slug}`} className="group block">
                <span className="mb-2 block text-[13px] text-muted transition-colors group-hover:text-accent-text">Bulan {m.month}</span>
                <span className="sel block"><Poster id={m.id} className="!rounded-none" /></span>
                <h3 className="mt-4 text-[17px] font-semibold leading-snug sm:text-xl">{m.title}</h3>
                <p className="mt-1.5 hidden text-[15px] leading-relaxed text-muted sm:block">{m.tagline}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y bg-surface py-24 sm:py-32">
        <div className="wrap">
          <h2 className="max-w-[16ch] text-4xl font-bold leading-[1.06] sm:text-6xl">Ini potongan satu lesson.</h2>
          <p className="mt-5 max-w-[56ch] text-[17px] leading-relaxed text-muted">
            Diambil dari “{sample.title}”. Tombolnya berfungsi, jadi silakan dicoba.
          </p>
          <div className="mt-14 grid gap-x-14 gap-y-16 lg:grid-cols-2">
            <div className="lg:sticky lg:top-28 lg:self-start" data-r="up">
              <Compare id="contoh" bad={FIGURES.m1l2.bad} good={FIGURES.m1l2.good} badText={sample.badExample} goodText={sample.goodExample} />
            </div>
            <div>
              <div data-r="wipe" className="rounded-2xl p-6 text-coal sm:p-9" style={{ background: "#FF7A4D" }}>
                <h3 className="text-[15px] font-semibold">Bayangkan begini</h3>
                <p className="mt-2 text-xl font-medium leading-relaxed">{sample.analogy}</p>
              </div>
              <div data-r="up" className="mt-10">
                <h3 className="text-2xl font-bold">{sample.sections[0].heading}</h3>
                <p className="mt-3 text-[17px] leading-[1.75]">{sample.sections[0].body}</p>
              </div>
              <div data-r="up" className="mt-12 border-t pt-10">
                <h3 className="mb-5 text-2xl font-bold">Sudah paham?</h3>
                <Quiz questions={sample.quiz} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContrastBand />

      <section className="wrap py-24 sm:py-32">
        <div className="grid gap-x-14 gap-y-12 lg:grid-cols-[1fr_1.1fr]">
          <div className="lg:pt-10">
            <h2 className="text-4xl font-bold leading-[1.06] sm:text-6xl">Pulang bawa portfolio, bukan cuma catatan.</h2>
            <p className="mt-6 max-w-[48ch] text-[17px] leading-relaxed text-muted">
              Tiap modul punya proyek. Dari coretan di kertas, alur di dinding, sampai studi kasus yang siap kamu ceritakan saat wawancara.
            </p>
            <ul className="mt-8 border-t">
              {curriculum.slice(-3).concat(curriculum[2]).map((m) => (
                <li key={m.id} className="flex items-center gap-4 border-b py-4">
                  <span className="h-4 w-4 shrink-0 bg-accent" aria-hidden="true" />
                  <span className="flex-1 text-[17px] font-medium">{m.project.title}</span>
                  <span className="text-sm text-muted">Bulan {m.month}</span>
                </li>
              ))}
            </ul>
            <Link href="/portfolio" className="btn btn-ghost mt-8">
              Lihat panduan portfolio <IconArrowRight width={18} height={18} />
            </Link>
          </div>
          <div className="grid grid-cols-6 gap-4">
            <div data-r="wipe" className="col-span-6 aspect-[3/2] overflow-hidden rounded-2xl">
              <Photo name="sketsa" w={1120} h={747} alt="Tangan memegang pena oranye, menggambar rangka layar di kertas" />
            </div>
            <div data-r="wipe" className="col-span-3 aspect-square overflow-hidden rounded-2xl"><Photo name="flow" w={1120} h={747} alt="Deretan rancangan layar ditempel di dinding membentuk alur" /></div>
            <div data-r="wipe" className="col-span-3 aspect-square overflow-hidden rounded-2xl"><Photo name="kertas" w={1120} h={747} alt="Lembar-lembar sketsa antarmuka di atas meja" /></div>
          </div>
        </div>
      </section>

      <section className="bg-accent text-coal">
        <div className="wrap flex flex-col items-start gap-10 py-20 sm:py-28 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="max-w-[15ch] text-[2.7rem] font-bold leading-[1.03] tracking-[-0.04em] sm:text-7xl">Lesson pertama cuma {lessons[0].estimatedMinutes} menit.</h2>
          <StartButton className="btn-ink" />
        </div>
      </section>
    </>
  );
}
