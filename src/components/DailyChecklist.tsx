"use client";

import { useApp } from "@/context/AppProvider";
import { DAILY_TASKS } from "@/data/dailyPlan";
import { TickBox } from "@/components/Checklist";

export function DailyChecklist({ compact = false }: { compact?: boolean }) {
  const { toggleDailyTask, isDailyTaskDone, hydrated } = useApp();
  return (
    <ul>
      {DAILY_TASKS.map((task) => {
        const done = hydrated && isDailyTaskDone(task.id);
        return (
          <li key={task.id} className="border-t">
            <button
              onClick={() => toggleDailyTask(task.id)}
              aria-pressed={done}
              className={`flex w-full items-start gap-4 text-left ${compact ? "py-3.5" : "py-5"}`}
            >
              <TickBox on={done} />
              <span className="flex-1">
                <span className={`flex justify-between gap-3 font-semibold ${compact ? "text-[15px]" : "text-lg"} ${done ? "text-muted" : ""}`}>
                  {task.title}
                  <span className="shrink-0 text-sm font-normal text-muted">{task.minutes} mnt</span>
                </span>
                {!compact && <span className="mt-1 block text-[15px] leading-relaxed text-muted">{task.description}</span>}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
