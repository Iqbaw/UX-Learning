"use client";

import { useMemo } from "react";
import { useApp } from "@/context/AppProvider";
import { DailyChecklist } from "@/components/DailyChecklist";
import { PageHeader } from "@/components/ui";
import { DAILY_QUOTES, DAILY_TASKS } from "@/data/dailyPlan";
import { todayKey } from "@/lib/storage";

const DAYS = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

export default function DailyPlanPage() {
  const { dailyChecklist, streak, isDailyTaskDone, hydrated } = useApp();
  const total = DAILY_TASKS.reduce((a, t) => a + t.minutes, 0);
  const done = hydrated ? DAILY_TASKS.filter((t) => isDailyTaskDone(t.id)).length : 0;

  const { cells, monthName } = useMemo(() => {
    if (!hydrated) return { cells: [], monthName: "" };
    const now = new Date();
    const [y, m] = [now.getFullYear(), now.getMonth()];
    const pad = (new Date(y, m, 1).getDay() + 6) % 7;
    const len = new Date(y, m + 1, 0).getDate();
    return {
      monthName: now.toLocaleDateString("id-ID", { month: "long", year: "numeric" }),
      cells: [
        ...Array.from({ length: pad }, () => null),
        ...Array.from({ length: len }, (_, i) => {
          const key = todayKey(new Date(y, m, i + 1));
          return {
            day: i + 1,
            today: key === todayKey(),
            n: Object.values(dailyChecklist[key] ?? {}).filter(Boolean).length,
          };
        }),
      ],
    };
  }, [dailyChecklist, hydrated]);

  return (
    <div className="wrap pb-24 pt-6">
      <PageHeader
        title={`Rencana ${Math.floor(total / 60)} jam ${total % 60} menit sehari.`}
        desc="Empat kegiatan yang saling menguatkan. Punya waktu lebih sedikit? Kerjakan satu saja, yang penting besok kembali lagi."
      />
      <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr]">
        <section>
          <div className="mb-5 flex items-center gap-4 text-[15px]">
            <h2 className="text-2xl font-bold">Hari ini</h2>
            <span className="bar flex-1"><span style={{ transform: `scaleX(${done / DAILY_TASKS.length})` }} /></span>
            <span className="text-muted">{done} dari {DAILY_TASKS.length}</span>
          </div>
          <DailyChecklist />
          <p className="border-t pt-6 text-lg font-medium">{hydrated ? DAILY_QUOTES[new Date().getDate() % DAILY_QUOTES.length] : "\u00a0"}</p>
        </section>
        <section className="card self-start p-5 sm:p-7">
          <p className="text-6xl font-bold tracking-tight">{hydrated ? streak : 0}</p>
          <p className="text-[15px] text-muted">hari berturut-turut</p>
          <h2 className="mb-3 mt-7 min-h-[28px] text-lg font-bold capitalize">{monthName}</h2>
          <div className="grid min-h-[260px] auto-rows-min grid-cols-7 gap-1.5 text-center">
            {DAYS.map((d) => <span key={d} className="pb-1 text-xs text-muted">{d}</span>)}
            {cells.map((c, i) =>
              c === null ? <span key={i} /> : (
                <span
                  key={i}
                  title={c.n ? `${c.n} tugas selesai` : undefined}
                  className={`grid aspect-square place-items-center rounded-lg text-sm transition-colors duration-500 ${
                    c.n ? "bg-accent font-bold text-coal" : "bg-track"
                  } ${c.today ? "outline outline-2 outline-offset-2 outline-ink" : ""}`}
                >
                  {c.day}
                </span>
              ),
            )}
          </div>
          <p className="mt-5 text-sm text-muted">Tanggal berwarna berarti ada minimal satu tugas selesai.</p>
        </section>
      </div>
    </div>
  );
}
