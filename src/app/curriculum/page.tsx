import { curriculum } from "@/data/curriculum";
import { Poster } from "@/components/Poster";
import { ModuleLink, TotalProgress } from "@/components/ModuleCard";
import { LevelBadge, PageHeader } from "@/components/ui";

export const metadata = {
  title: "Kurikulum 12 bulan · UX Mastery Lab",
  description: "Dua belas modul UI/UX yang tersusun bertahap, dari fondasi visual sampai klien pertama.",
};

export default function CurriculumPage() {
  return (
    <div className="wrap pb-24 pt-6">
      <PageHeader
        title="Dua belas bulan, dari nol sampai siap kerja."
        desc="Kerjakan berurutan. Modul berikutnya terbuka setelah kamu menandai semua lesson di modul sebelumnya."
      />
      <TotalProgress />
      <ol className="mt-14">
        {curriculum.map((m) => (
          <li key={m.id} id={m.slug} className="border-t py-10 sm:py-14">
            <ModuleLink moduleId={m.id} className="grid gap-x-12 gap-y-7 md:grid-cols-[minmax(240px,340px)_1fr] md:grid-rows-[auto_1fr] lg:grid-cols-[340px_1fr_300px]">
                <div data-r="wipe" className="md:row-span-3 lg:row-span-2"><Poster id={m.id} /></div>
                <div>
                  <p className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[15px] text-muted">
                    <span>Bulan {m.month}</span>
                    <LevelBadge level={m.level} />
                  </p>
                  <h2 className="mt-3 text-3xl font-bold leading-[1.1] sm:text-[2.6rem]">{m.title}</h2>
                  <p className="mt-4 max-w-[56ch] text-[16.5px] leading-relaxed text-muted">{m.description}</p>
                </div>
                <ul className="self-start text-[15px] leading-snug md:col-start-2 lg:col-start-3 lg:row-span-2 lg:row-start-1">
                  {m.lessons.map((l) => (
                    <li key={l.id} className="flex justify-between gap-4 border-b py-3 first:pt-0">
                      <span>{l.title}</span>
                      <span className="shrink-0 text-muted">{l.estimatedMinutes} mnt</span>
                    </li>
                  ))}
                </ul>
            </ModuleLink>
          </li>
        ))}
      </ol>
    </div>
  );
}
